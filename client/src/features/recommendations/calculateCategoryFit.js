import { categoryWeights, factorLabels, recommendationConfig } from '../../data/recommendationConfig.js';
import { costFit, similarity } from './attributeCompatibility.js';

function scoreAttributes(instrument, preferences, category) {
  const active = Object.entries(preferences[category]);
  if (active.length === 0) return { score: null, priority: 0, factors: [] };

  const totalImportance = active.reduce((sum, [, preference]) => sum + preference.importance, 0);
  const factors = active.map(([key, preference]) => {
    const value = instrument[category][key];
    const fit = category === 'practical' && key === 'startingCost'
      ? costFit(preference.maximum, value)
      : similarity(preference.desired, typeof value === 'boolean' ? Number(value) : value);
    return {
      factor: `${category}.${key}`,
      category: category === 'genres' || category === 'musicalRoles' ? 'musical' : category,
      label: factorLabels[category][key],
      fit,
      importance: preference.importance,
      shareWithinCategory: preference.importance / totalImportance,
    };
  });

  return {
    score: factors.reduce((sum, factor) => sum + factor.fit * factor.shareWithinCategory, 0),
    // The strongest stated priority sets the category's distance from neutral.
    // Otherwise a lone low-importance answer would become full-strength after
    // the within-category weighted average is normalized.
    priority: Math.max(...factors.map((factor) => factor.importance)),
    factors,
  };
}

function scoreMusical(instrument, preferences) {
  const genres = scoreAttributes(instrument, preferences, 'genres');
  const roles = scoreAttributes(instrument, preferences, 'musicalRoles');
  const groups = [
    { result: genres, weight: recommendationConfig.musicalMix.genres * genres.priority },
    { result: roles, weight: recommendationConfig.musicalMix.musicalRoles * roles.priority },
  ].filter(({ result }) => result.score !== null);
  if (groups.length === 0) return { score: null, priority: 0, factors: [] };

  const activeWeight = groups.reduce((sum, group) => sum + group.weight, 0);
  return {
    score: groups.reduce((sum, group) => sum + group.result.score * group.weight / activeWeight, 0),
    priority: Math.max(...groups.map((group) => group.result.priority)),
    factors: groups.flatMap((group) => group.result.factors.map((factor) => ({
      ...factor,
      shareWithinCategory: factor.shareWithinCategory * group.weight / activeWeight,
    }))),
  };
}

export function calculateCategoryFit(instrument, preferences) {
  const musical = scoreMusical(instrument, preferences);
  const results = {
    musical,
    practical: scoreAttributes(instrument, preferences, 'practical'),
    goals: scoreAttributes(instrument, preferences, 'goals'),
    learning: scoreAttributes(instrument, preferences, 'learning'),
    lifestyle: scoreAttributes(instrument, preferences, 'lifestyle'),
    beginnerExperience: scoreAttributes(instrument, preferences, 'beginnerExperience'),
  };
  const activeWeight = Object.entries(results).reduce(
    (sum, [category, result]) => sum + (result.score === null ? 0 : categoryWeights[category]),
    0,
  );
  const categoryScores = Object.fromEntries(
    Object.entries(results).map(([category, result]) => [category, result.score]),
  );
  if (activeWeight === 0) return { baseScore: recommendationConfig.neutralScore, categoryScores, factors: [] };

  const factors = Object.entries(results).flatMap(([category, result]) => {
    if (result.score === null) return [];
    const categoryShare = categoryWeights[category] / activeWeight;
    return result.factors.map((factor) => ({
      ...factor,
      impact: (factor.fit - recommendationConfig.neutralScore) * factor.shareWithinCategory * categoryShare * result.priority,
    }));
  });
  const baseScore = recommendationConfig.neutralScore + Object.entries(results).reduce(
    (sum, [category, result]) => sum + (result.score === null
      ? 0
      : (result.score - recommendationConfig.neutralScore) * result.priority * categoryWeights[category] / activeWeight),
    0,
  );
  return { baseScore, categoryScores, factors };
}
