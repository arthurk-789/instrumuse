import { categoryWeights, preferenceKeys, recommendationConfig } from '../../data/recommendationConfig.js';
import { clamp01 } from './attributeCompatibility.js';

export function calculateConfidence(preferences) {
  const config = recommendationConfig.confidence;
  const entries = Object.keys(preferenceKeys).flatMap((category) => Object.values(preferences[category]));
  const answeredPreferences = entries.length;
  const importanceTotal = entries.reduce((sum, entry) => sum + entry.importance, 0);
  const musicalAnswered = Object.keys(preferences.genres).length > 0
    || Object.keys(preferences.musicalRoles).length > 0;
  const otherCategories = ['practical', 'goals', 'learning', 'lifestyle', 'beginnerExperience'];
  const activeCategoryCount = Number(musicalAnswered)
    + otherCategories.filter((category) => Object.keys(preferences[category]).length > 0).length;
  const categoryCoverage = activeCategoryCount / Object.keys(categoryWeights).length;

  // An explicit headphone requirement and an opposite stated desire cannot both
  // describe the same practice preference. Other different goals are not assumed
  // to be contradictions merely because they pull a ranking in different directions.
  const conflicts = [];
  const headphones = preferences.practical.headphoneSupport;
  if (headphones?.conflictingAnswer) {
    conflicts.push({ factor: 'headphoneSupport', reason: 'Required headphone practice conflicts with the stated headphone preference.' });
  }

  const score = clamp01((
    config.countWeight * Math.min(1, answeredPreferences / config.fullPreferenceCount)
    + config.categoryWeight * categoryCoverage
    + config.importanceWeight * Math.min(1, importanceTotal / config.fullImportanceTotal)
  ) * Math.max(0, 1 - conflicts.length * config.conflictPenalty));

  return {
    score,
    level: score >= config.highThreshold ? 'high' : score >= config.moderateThreshold ? 'moderate' : 'low',
    answeredPreferences,
    categoryCoverage,
    conflicts,
  };
}
