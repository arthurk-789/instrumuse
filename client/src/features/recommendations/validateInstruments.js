import { discoveryClasses, soundCharacters } from '../../data/discoveryAttributes.js';

const scoreKeys = {
  genres: [
    'rock',
    'pop',
    'metal',
    'blues',
    'jazz',
    'classical',
    'rnb',
    'funk',
    'folkCountry',
    'electronic',
  ],
  musicalRoles: [
    'melodicRole',
    'harmonicRole',
    'rhythmicRole',
    'bassRole',
    'singingAccompaniment',
    'songwritingUtility',
    'soloPotential',
    'ensemblePotential',
  ],
  practical: [
    'ongoingCost',
    'portability',
    'spaceEfficiency',
    'naturalVolume',
    'volumeControl',
    'setupSimplicity',
    'maintenanceSimplicity',
    'durability',
  ],
  learning: [
    'initialAccessibility',
    'earlyProgressSpeed',
    'technicalCeiling',
    'coordinationDemand',
    'fingerDexterityDemand',
    'limbIndependenceDemand',
    'rhythmDemand',
    'readingDependency',
    'theoryDependency',
    'physicalDemand',
  ],
  lifestyle: [
    'shortSessionSuitability',
    'casualLearningSuitability',
    'selfTeachingSuitability',
    'apartmentSuitability',
    'travelSuitability',
    'sharedSpaceSuitability',
    'lowFrictionPractice',
  ],
  goals: [
    'playSongs',
    'playInBand',
    'performSolo',
    'songwriting',
    'musicProduction',
    'improvisation',
    'accompanyVocals',
    'compose',
    'jamWithOthers',
    'casualHobby',
  ],
  beginnerExperience: [
    'physicalComfort',
    'lowInitialFrustration',
    'tuningSimplicity',
    'lowEquipmentDependence',
    'feedbackClarity',
    'recognizableMusicAccessibility',
  ],
};

const isPlainObject = (value) =>
  value !== null &&
  typeof value === 'object' &&
  !Array.isArray(value) &&
  (Object.getPrototypeOf(value) === Object.prototype ||
    Object.getPrototypeOf(value) === null);

function requireObject(value, path) {
  if (!isPlainObject(value)) {
    throw new Error(`${path} must be a plain object.`);
  }
}

function requireExactKeys(value, expectedKeys, path) {
  const expected = new Set(expectedKeys);

  for (const key of expectedKeys) {
    if (!Object.hasOwn(value, key)) {
      throw new Error(`${path}.${key} is required.`);
    }
  }

  for (const key of Object.keys(value)) {
    if (!expected.has(key)) {
      throw new Error(`${path}.${key} is not a recognized field.`);
    }
  }
}

function requireScore(value, path) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error(`${path} must be a finite number between 0 and 1.`);
  }
}

function requireNonnegativeNumber(value, path) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    throw new Error(`${path} must be a finite, nonnegative number.`);
  }
}

/**
 * Fail early if a manually curated instrument profile is incomplete or malformed.
 * Valid profiles are returned unchanged so this can be used when loading catalog data.
 */
export function validateInstruments(instruments) {
  if (!Array.isArray(instruments) || instruments.length === 0) {
    throw new Error('Instruments must be a non-empty array.');
  }

  const ids = new Set();
  const categories = Object.keys(scoreKeys);

  instruments.forEach((instrument, index) => {
    const path = `instruments[${index}]`;
    requireObject(instrument, path);
    requireExactKeys(instrument, ['id', 'name', 'family', 'discoveryClass', 'soundCharacters', ...categories], path);

    if (typeof instrument.id !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(instrument.id)) {
      throw new Error(`${path}.id must be a non-empty lowercase, hyphenated ID.`);
    }
    if (ids.has(instrument.id)) {
      throw new Error(`${path}.id duplicates the instrument ID "${instrument.id}".`);
    }
    ids.add(instrument.id);

    for (const key of ['name', 'family']) {
      if (typeof instrument[key] !== 'string' || instrument[key].trim() === '') {
        throw new Error(`${path}.${key} must be a non-empty string.`);
      }
    }

    if (typeof instrument.discoveryClass !== 'string' || !Object.hasOwn(discoveryClasses, instrument.discoveryClass)) {
      throw new Error(`${path}.discoveryClass must be a supported instrument class.`);
    }
    const tags = instrument.soundCharacters;
    if (!Array.isArray(tags) || tags.length === 0 || new Set(tags).size !== tags.length
      || [...tags].some((tag) => typeof tag !== 'string' || !Object.hasOwn(soundCharacters, tag))) {
      throw new Error(`${path}.soundCharacters must contain unique supported sound tags.`);
    }

    for (const category of categories) {
      const categoryPath = `${path}.${category}`;
      const values = instrument[category];
      requireObject(values, categoryPath);

      const expectedKeys = category === 'practical'
        ? ['startingCost', 'headphoneSupport', ...scoreKeys.practical]
        : scoreKeys[category];
      requireExactKeys(values, expectedKeys, categoryPath);

      for (const key of scoreKeys[category]) {
        requireScore(values[key], `${categoryPath}.${key}`);
      }
    }

    const practicalPath = `${path}.practical`;
    const { startingCost, headphoneSupport } = instrument.practical;
    requireObject(startingCost, `${practicalPath}.startingCost`);
    requireExactKeys(startingCost, ['minimum', 'typical'], `${practicalPath}.startingCost`);
    requireNonnegativeNumber(startingCost.minimum, `${practicalPath}.startingCost.minimum`);
    requireNonnegativeNumber(startingCost.typical, `${practicalPath}.startingCost.typical`);

    if (startingCost.minimum > startingCost.typical) {
      throw new Error(`${practicalPath}.startingCost.minimum cannot exceed typical.`);
    }
    if (typeof headphoneSupport !== 'boolean') {
      throw new Error(`${practicalPath}.headphoneSupport must be a Boolean.`);
    }
  });

  return instruments;
}
