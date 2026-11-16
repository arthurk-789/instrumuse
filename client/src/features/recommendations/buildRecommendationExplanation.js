import { questionWeightTiers, recommendationConfig } from '../../data/recommendationConfig.js';

export function buildRecommendationExplanation(categoryFit, constraintResult, interactionResult, discoveryFit) {
  const explanationFactors = [
    ...categoryFit.factors.map(({ factor, category, label, fit, importance, impact }) => ({
      factor, category, label, fit, importance, impact, source: 'categoryFit', tier: 'core',
    })),
    ...constraintResult.constraints.map(({ factor, label, adjustment, severity, conflict }) => ({
      factor, label, impact: adjustment, severity, conflict, source: 'constraint', tier: 'core',
    })),
    ...interactionResult.interactions.map(({ factor, label, adjustment }) => ({
      factor, label, impact: adjustment, source: 'interaction', tier: 'core',
    })),
    ...discoveryFit.factors,
  ];
  const { minimumImpact, maxItemsPerSide } = recommendationConfig.explanation;
  const byImpact = (left, right) => right.impact - left.impact;
  const byTier = (left, right) => questionWeightTiers[right.tier] - questionWeightTiers[left.tier];
  const budgetWarning = constraintResult.constraints.some((item) => item.factor === 'startingCost');
  const strengths = explanationFactors
    .filter((item) => item.tier !== 'nuance' && item.impact >= minimumImpact
      && !(budgetWarning && item.factor === 'practical.startingCost'))
    .sort((left, right) => byTier(left, right) || byImpact(left, right))
    .slice(0, maxItemsPerSide);
  const tradeoffs = explanationFactors
    .filter((item) => item.tier !== 'nuance'
      && (item.impact <= -minimumImpact || (item.source === 'constraint' && item.severity === 'medium')))
    .sort((left, right) => byTier(left, right) || left.impact - right.impact)
    .slice(0, maxItemsPerSide);

  const secondaryStrength = discoveryFit.factors
    .filter((item) => item.source === 'quizRefinement' && item.impact >= minimumImpact
      && !strengths.some((strength) => strength.label === item.label))
    .sort((left, right) => byTier(left, right) || byImpact(left, right))[0] ?? null;

  return { strengths, tradeoffs, secondaryStrength, explanationFactors };
}
