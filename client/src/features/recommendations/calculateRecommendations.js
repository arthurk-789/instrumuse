import { instruments } from '../../data/instruments.js';
import { clamp01 } from './attributeCompatibility.js';
import { applyConstraints } from './applyConstraints.js';
import { applyInteractionRules } from './applyInteractionRules.js';
import { buildRecommendationExplanation } from './buildRecommendationExplanation.js';
import { calculateCategoryFit } from './calculateCategoryFit.js';
import { calculateConfidence } from './calculateConfidence.js';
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
    const score = clamp01(
      categoryFit.baseScore + constraintResult.adjustment + interactionResult.adjustment,
    );
    const explanation = buildRecommendationExplanation(categoryFit, constraintResult, interactionResult);

    return {
      instrumentId: instrument.id,
      instrumentName: instrument.name,
      score,
      categoryScores: categoryFit.categoryScores,
      strengths: explanation.strengths,
      tradeoffs: explanation.tradeoffs,
      constraints: constraintResult.constraints,
      explanationFactors: explanation.explanationFactors,
      confidence,
      debug: {
        baseScore: categoryFit.baseScore,
        constraintAdjustment: constraintResult.adjustment,
        interactionAdjustment: interactionResult.adjustment,
        finalScore: score,
      },
    };
  }).sort((left, right) => right.score - left.score
    || (left.instrumentId < right.instrumentId ? -1 : left.instrumentId > right.instrumentId ? 1 : 0));
}
