import { recommendationConfig } from '../../data/recommendationConfig.js';

export function buildRecommendationExplanation(categoryFit, constraintResult, interactionResult) {
  const explanationFactors = [
    ...categoryFit.factors.map(({ factor, category, label, fit, importance, impact }) => ({
      factor, category, label, fit, importance, impact, source: 'categoryFit',
    })),
    ...constraintResult.constraints.map(({ factor, label, adjustment, severity, conflict }) => ({
      factor, label, impact: adjustment, severity, conflict, source: 'constraint',
    })),
    ...interactionResult.interactions.map(({ factor, label, adjustment }) => ({
      factor, label, impact: adjustment, source: 'interaction',
    })),
  ];
  const { minimumImpact, maxItemsPerSide } = recommendationConfig.explanation;
  const byImpact = (left, right) => right.impact - left.impact;
  const budgetWarning = constraintResult.constraints.some((item) => item.factor === 'startingCost');
  const strengths = explanationFactors
    .filter((item) => item.impact >= minimumImpact
      && !(budgetWarning && item.factor === 'practical.startingCost'))
    .sort(byImpact)
    .slice(0, maxItemsPerSide);
  const tradeoffs = explanationFactors
    .filter((item) => item.impact <= -minimumImpact || (item.source === 'constraint' && item.severity === 'medium'))
    .sort((left, right) => left.impact - right.impact)
    .slice(0, maxItemsPerSide);

  return { strengths, tradeoffs, explanationFactors };
}
