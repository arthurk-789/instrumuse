import { instruments } from '../../data/instruments.js';
import { instrumentCatalog } from '../../data/instrumentCatalog.js';
import { instrumentFamiliarization } from '../../data/instrumentFamiliarization.js';
import { getGettingStartedContent } from '../discovery/getGettingStartedContent.js';
import {
  formatComparisonLevel,
  formatHeadphoneSupport,
  formatStartingCost,
  formatStrongestGenres,
} from './formatComparisonValue.js';

// Display definitions only. Values stay in the existing product data; comparison
// never recalculates recommendations or reads/writes the discovery journey.
function levelRow(category, id, label, inverse = false) {
  return {
    id,
    label,
    getValue: (instrument) => formatComparisonLevel(instrument[category]?.[id], { inverse }),
  };
}

export const comparisonSections = [
  {
    id: 'practical',
    title: 'Practical',
    description: 'Everyday setup and ownership. Starting costs are approximate USD planning estimates, not current price quotes.',
    rows: [
      {
        id: 'startingCost',
        label: 'Typical beginner starting cost',
        getValue: (instrument) => formatStartingCost(instrument.practical?.startingCost?.typical),
      },
      levelRow('practical', 'portability', 'Portability'),
      levelRow('practical', 'spaceEfficiency', 'Space required', true),
      levelRow('practical', 'naturalVolume', 'Natural volume'),
      levelRow('practical', 'volumeControl', 'Volume control'),
      {
        id: 'headphoneSupport',
        label: 'Headphone support',
        getValue: (instrument) => formatHeadphoneSupport(instrument.practical?.headphoneSupport),
      },
      levelRow('practical', 'setupSimplicity', 'Setup complexity', true),
      levelRow('practical', 'maintenanceSimplicity', 'Maintenance requirements', true),
    ],
  },
  {
    id: 'learning',
    title: 'Learning experience',
    description: 'Broad starting-point expectations, not universal difficulty rankings. Your experience depends on support, goals, and practice.',
    rows: [
      levelRow('learning', 'initialAccessibility', 'Initial accessibility'),
      levelRow('learning', 'earlyProgressSpeed', 'Expected early progress'),
      levelRow('learning', 'coordinationDemand', 'Coordination demand'),
      levelRow('learning', 'fingerDexterityDemand', 'Finger dexterity demand'),
      levelRow('learning', 'physicalDemand', 'Physical demand'),
      levelRow('learning', 'readingDependency', 'Reading dependency'),
    ],
  },
  {
    id: 'musical',
    title: 'Musical fit',
    description: 'Common strengths and roles, not limits on the music you can make.',
    rows: [
      {
        id: 'genres',
        label: 'Strongest genres',
        getValue: (instrument) => formatStrongestGenres(instrument.genres),
      },
      levelRow('musicalRoles', 'melodicRole', 'Melodic role'),
      levelRow('musicalRoles', 'harmonicRole', 'Harmonic role'),
      levelRow('musicalRoles', 'rhythmicRole', 'Rhythmic role'),
      levelRow('musicalRoles', 'soloPotential', 'Solo potential'),
      levelRow('musicalRoles', 'ensemblePotential', 'Ensemble potential'),
      levelRow('musicalRoles', 'singingAccompaniment', 'Singing accompaniment'),
      levelRow('musicalRoles', 'songwritingUtility', 'Songwriting usefulness'),
    ],
  },
  {
    id: 'lifestyle',
    title: 'Lifestyle',
    description: 'How a typical setup fits into daily life.',
    rows: [
      levelRow('lifestyle', 'apartmentSuitability', 'Apartment suitability'),
      levelRow('lifestyle', 'travelSuitability', 'Travel suitability'),
      levelRow('lifestyle', 'shortSessionSuitability', 'Short-session suitability'),
      levelRow('lifestyle', 'selfTeachingSuitability', 'Self-teaching suitability'),
      levelRow('lifestyle', 'lowFrictionPractice', 'Easy-to-start practice'),
    ],
  },
];

export function getComparisonInstrument(instrumentId) {
  const instrument = instruments.find(({ id }) => id === instrumentId);
  if (!instrument) return null;

  const catalog = instrumentCatalog.find(({ id }) => id === instrumentId);
  const familiarization = instrumentFamiliarization[instrumentId];
  const preparation = getGettingStartedContent(instrumentId);
  const setups = preparation?.setups.length > 0
    ? preparation.setups.map((setup) => ({
      id: setup.id,
      label: setup.label,
      items: getGettingStartedContent(instrumentId, setup.id)?.equipment.essential.map(({ name }) => name) ?? [],
    }))
    : [{
      id: 'standard',
      label: 'Core beginner setup',
      items: preparation?.equipment.essential.map(({ name }) => name) ?? [],
    }];

  return {
    ...instrument,
    familyLabel: familiarization?.family ?? instrument.family,
    description: catalog?.description ?? familiarization?.overview.description ?? '',
    pros: [...(catalog?.pros ?? [])],
    considerations: [...(catalog?.considerations ?? [])],
    setupGroups: setups,
  };
}
