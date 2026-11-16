import { discoveryClasses, soundCharacters } from '../../data/discoveryAttributes.js';
import { factorLabels, questionWeightTiers, recommendationConfig } from '../../data/recommendationConfig.js';
import { similarity } from './attributeCompatibility.js';

function refinementFactors(instrument, refinement, hasClassPreference) {
  const { questionId, tier, preferences } = refinement;
  const factors = Object.entries(preferences).flatMap(([category, entries]) => {
    // Once the class has been stated explicitly, don't award another vote for
    // the same kind of physical interaction.
    if (category === 'discoveryClasses') {
      if (hasClassPreference) return [];
      const alternatives = Object.entries(entries);
      if (alternatives.length === 0) return [];
      return [{
        factor: 'discoveryClasses',
        label: 'Preferred way of playing',
        importance: Math.max(...alternatives.map(([, { importance }]) => importance)),
        fit: Math.max(...alternatives.map(([key, { desired }]) => similarity(desired, Number(instrument.discoveryClass === key)))),
      }];
    }

    return Object.entries(entries).map(([key, { desired, importance }]) => {
      let value = instrument[category]?.[key];
      let label = factorLabels[category]?.[key];
      if (category === 'soundCharacters') {
        value = Number(instrument.soundCharacters.includes(key));
        label = `${soundCharacters[key]} sound`;
      }
      return { factor: `${category}.${key}`, label, importance, fit: similarity(desired, Number(value)) };
    });
  });

  // Each question gets one influence budget regardless of how many traits it uses.
  const totalImportance = Math.max(1, factors.reduce((sum, factor) => sum + factor.importance, 0));
  const weight = recommendationConfig.discovery.refinementScale * questionWeightTiers[tier];
  return factors.map((factor) => ({
    ...factor,
    source: 'quizRefinement',
    questionId,
    tier,
    impact: (factor.fit - recommendationConfig.neutralScore) * weight * factor.importance / totalImportance,
  }));
}

export function calculateDiscoveryFit(instrument, preferences) {
  const config = recommendationConfig.discovery;
  const classMatch = instrument.discoveryClass === preferences.discoveryClass;
  const classBonus = classMatch ? config.classBonus * questionWeightTiers.core : 0;
  const details = preferences.refinements.flatMap((refinement) => refinementFactors(
    instrument, refinement, Boolean(preferences.discoveryClass),
  ));
  const rawAdjustment = details.reduce((sum, factor) => sum + factor.impact, 0);
  const limit = config.maxRefinementAdjustment;
  const refinementAdjustment = Math.min(limit, Math.max(-limit, rawAdjustment));
  const scale = rawAdjustment === 0 ? 1 : refinementAdjustment / rawAdjustment;

  return {
    classBonus,
    refinementAdjustment,
    factors: [
      ...(classMatch ? [{
        factor: 'discoveryClass',
        label: `Fits your interest in ${discoveryClasses[instrument.discoveryClass].label.toLowerCase()}`,
        source: 'classPreference',
        tier: 'core',
        impact: classBonus,
      }] : []),
      ...details.map((factor) => ({ ...factor, impact: factor.impact * scale })),
    ],
  };
}
