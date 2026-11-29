import { matchesDiscoveryPreference } from '../../data/discoveryAttributes.js';
import { recommendationConfig } from '../../data/recommendationConfig.js';

// The last card may represent the requested class, without re-ranking the
// engine's results or treating coverage as additional compatibility points.
export function selectDisplayedMatches(ranked, preferredClass, count = recommendationConfig.discovery.matchCount) {
  const matches = ranked.slice(0, count);
  const fitsPreference = (match) => matchesDiscoveryPreference(match.discoveryClass, preferredClass);
  if (matches.length < 2 || !preferredClass || matches.some(fitsPreference)) {
    return matches;
  }
  const classMatch = ranked.find(fitsPreference);
  return classMatch ? [...matches.slice(0, -1), classMatch] : matches;
}
