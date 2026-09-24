import { preferenceKeys, recommendationConfig } from '../../data/recommendationConfig.js';

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
}

function assertUnit(value, path) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1) {
    throw new TypeError(`${path} must be a finite number from 0 to 1.`);
  }
  return value;
}

function assertShape(value, allowedKeys, path) {
  for (const key of Object.keys(value)) {
    if (!allowedKeys.includes(key)) throw new TypeError(`Unknown preference field: ${path}.${key}.`);
  }
}

function normalizeCost(value) {
  const cost = typeof value === 'number' ? { maximum: value } : value;
  if (!isRecord(cost)) throw new TypeError('practical.startingCost must contain a maximum budget.');
  assertShape(cost, ['maximum', 'importance'], 'practical.startingCost');
  if (typeof cost.maximum !== 'number' || !Number.isFinite(cost.maximum) || cost.maximum < 0) {
    throw new TypeError('practical.startingCost.maximum must be a nonnegative USD amount.');
  }
  return { maximum: cost.maximum, importance: assertUnit(cost.importance ?? 1, 'practical.startingCost.importance') };
}

function normalizeAttribute(value, category, key) {
  const path = `${category}.${key}`;
  if (category === 'genres' && typeof value === 'number') {
    return { desired: 1, importance: assertUnit(value, path) };
  }
  if (key === 'headphoneSupport' && typeof value === 'boolean') {
    return { desired: Number(value), importance: 1, required: false };
  }
  const preference = typeof value === 'number' ? { desired: value } : value;
  if (!isRecord(preference)) throw new TypeError(`${path} must be a preference object.`);
  assertShape(preference, key === 'headphoneSupport' ? ['desired', 'importance', 'required'] : ['desired', 'importance'], path);
  if (key === 'headphoneSupport' && preference.required !== undefined && typeof preference.required !== 'boolean') {
    throw new TypeError(`${path}.required must be a Boolean.`);
  }
  const desired = preference.desired ?? (preference.required ? 1 : undefined);
  const checkedDesired = assertUnit(desired, `${path}.desired`);
  const importance = assertUnit(preference.importance ?? 1, `${path}.importance`);
  const conflictingRequirement = key === 'headphoneSupport' && preference.required
    && checkedDesired < recommendationConfig.neutralScore;
  const normalized = {
    // A required capability must be matched even if the same input also says
    // it is unwanted; preserve that contradiction for confidence metadata.
    desired: preference.required ? 1 : checkedDesired,
    // An explicit requirement is near-hard even if importance was underspecified.
    importance: preference.required
      ? Math.max(importance, recommendationConfig.constraints.highImportance)
      : importance,
  };
  if (key === 'headphoneSupport') normalized.required = preference.required ?? false;
  if (conflictingRequirement) normalized.conflictingAnswer = true;
  return normalized;
}

/**
 * Converts domain preferences into a consistent shape without depending on quiz wording.
 * Example: genres.rock = 0.8 means strong interest; other attributes use
 * { desired: 0..1, importance: 0..1 }. Budget uses an actual USD maximum.
 * Missing and zero-importance preferences do not participate in scoring.
 */
export function normalizePreferences(rawPreferences = {}) {
  if (!isRecord(rawPreferences)) throw new TypeError('Preferences must be an object.');
  assertShape(rawPreferences, Object.keys(preferenceKeys), 'preferences');

  const normalized = Object.fromEntries(Object.keys(preferenceKeys).map((category) => [category, {}]));
  for (const [category, entries] of Object.entries(rawPreferences)) {
    if (entries === null || entries === undefined) continue;
    if (!isRecord(entries)) throw new TypeError(`${category} preferences must be an object.`);
    assertShape(entries, preferenceKeys[category], category);
    for (const [key, value] of Object.entries(entries)) {
      if (value === null || value === undefined) continue;
      const preference = category === 'practical' && key === 'startingCost'
        ? normalizeCost(value)
        : normalizeAttribute(value, category, key);
      if (preference.importance > 0) normalized[category][key] = preference;
    }
  }
  return normalized;
}
