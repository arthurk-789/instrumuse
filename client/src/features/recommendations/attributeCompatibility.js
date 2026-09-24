import { recommendationConfig } from '../../data/recommendationConfig.js';

export function clamp01(value) {
  return Math.min(1, Math.max(0, value));
}

export function similarity(desired, instrumentValue) {
  return clamp01(1 - Math.abs(desired - instrumentValue));
}

// Cost stays in USD in the catalog. Only the comparison with a user's actual
// maximum budget produces a normalized fit value.
export function costFit(maximum, startingCost) {
  const { minimum, typical } = startingCost;
  const { fitAtMinimum, fitBelowMinimum } = recommendationConfig.cost;
  if (maximum >= typical) return 1;
  if (maximum >= minimum) {
    if (typical === minimum) return 1;
    return fitAtMinimum + (1 - fitAtMinimum) * ((maximum - minimum) / (typical - minimum));
  }
  if (minimum === 0) return fitAtMinimum;
  return fitBelowMinimum + (fitAtMinimum - fitBelowMinimum) * (maximum / minimum);
}
