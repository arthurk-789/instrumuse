import { instruments } from '../../data/instruments.js';
import { clamp01 } from './attributeCompatibility.js';
import { applyConstraints } from './applyConstraints.js';
import { applyInteractionRules } from './applyInteractionRules.js';
import { buildRecommendationExplanation } from './buildRecommendationExplanation.js';
import { calculateCategoryFit } from './calculateCategoryFit.js';
import { calculateConfidence } from './calculateConfidence.js';
import { calculateDiscoveryFit } from './calculateDiscoveryFit.js';
import { normalizePreferences } from './normalizePreferences.js';
import { validateInstruments } from './validateInstruments.js';

/**
 * Returns deterministic compatibility rankings, not probabilities. No React,
 * persistence, or quiz wording is involved. An optional catalog supports
 * isolated tests and future data sources without changing the scoring model.
 */
export function calculateRecommendations(rawPreferences = {}, catalog = instruments) {
  validateInstruments(catalog);
  const preferences = normalizePreferences(rawPreferences);
  const confidence = calculateConfidence(preferences);

  return catalog.map((instrument) => {
    const constraintResult = applyConstraints(instrument, preferences);
    const categoryFit = calculateCategoryFit(instrument, preferences);
    const interactionResult = applyInteractionRules(instrument, preferences, categoryFit);
    const discoveryFit = calculateDiscoveryFit(instrument, preferences);
    const unclampedScore = categoryFit.baseScore + constraintResult.adjustment + interactionResult.adjustment
      + discoveryFit.classBonus + discoveryFit.refinementAdjustment;
    const score = clamp01(unclampedScore);
    const explanation = buildRecommendationExplanation(categoryFit, constraintResult, interactionResult, discoveryFit);

    return {
      instrumentId: instrument.id,
      instrumentName: instrument.name,
      discoveryClass: instrument.discoveryClass,
      score,
      categoryScores: categoryFit.categoryScores,
      strengths: explanation.strengths,
      secondaryStrength: explanation.secondaryStrength,
      tradeoffs: explanation.tradeoffs,
      constraints: constraintResult.constraints,
      explanationFactors: explanation.explanationFactors,
      confidence,
      debug: {
        baseScore: categoryFit.baseScore,
        constraintAdjustment: constraintResult.adjustment,
        interactionAdjustment: interactionResult.adjustment,
        classBonus: discoveryFit.classBonus,
        refinementAdjustment: discoveryFit.refinementAdjustment,
        unclampedScore,
        finalScore: score,
      },
    };
  }).sort((left, right) => right.score - left.score
    // Use the remaining fit signals when the shared breath bonus produces capped ties.
    || (preferences.discoveryClass === 'breath' ? right.debug.unclampedScore - left.debug.unclampedScore : 0)
    || (left.instrumentId < right.instrumentId ? -1 : left.instrumentId > right.instrumentId ? 1 : 0));
}
