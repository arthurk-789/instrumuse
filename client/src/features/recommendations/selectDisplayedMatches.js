import { recommendationConfig } from '../../data/recommendationConfig.js';

// The last card may represent the requested class, without re-ranking the
// engine's results or treating coverage as additional compatibility points.
export function selectDisplayedMatches(ranked, preferredClass, count = recommendationConfig.discovery.matchCount) {
  const matches = ranked.slice(0, count);
  if (matches.length < 2 || !preferredClass || matches.some((match) => match.discoveryClass === preferredClass)) {
    return matches;
  }
  const classMatch = ranked.find((match) => match.discoveryClass === preferredClass);
  return classMatch ? [...matches.slice(0, -1), classMatch] : matches;
}
