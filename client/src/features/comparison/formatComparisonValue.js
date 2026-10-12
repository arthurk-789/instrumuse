import { factorLabels } from '../../data/recommendationConfig.js';

const levels = ['Very low', 'Low', 'Moderate', 'High', 'Very high'];
const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

// These broad display bands describe the existing curated profiles, not test
// results or universal difficulty rankings. No recommendation scores are used.
export function formatComparisonLevel(value, { inverse = false } = {}) {
  if (!Number.isFinite(value) || value < 0 || value > 1) return 'Not available';
  const displayValue = inverse ? 1 - value : value;
  // Keep decimal boundaries stable after inversion (for example, 1 - 0.8).
  const band = Math.floor((displayValue + Number.EPSILON) * 5);
  return levels[Math.min(4, band)];
}

export function formatStartingCost(value) {
  if (!Number.isFinite(value) || value < 0) return 'Not available';
  // This is a planning estimate already in the instrument data, not a price quote.
  return `About ${currency.format(value)}`;
}

export function formatHeadphoneSupport(supported) {
  if (supported === true) return 'Yes, with compatible equipment';
  if (supported === false) return 'No, for the standard acoustic setup';
  return 'Not available';
}

export function formatStrongestGenres(genres) {
  if (!genres || typeof genres !== 'object') return 'Not available';
  const strongest = Object.entries(genres)
    .filter(([id, value]) => Object.hasOwn(factorLabels.genres, id)
      && Number.isFinite(value) && value > 0 && value <= 1)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 4)
    .map(([id]) => factorLabels.genres[id].replace(/ compatibility$/, ''));
  return strongest.length > 0 ? strongest.join(' · ') : 'Not available';
}
