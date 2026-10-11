import { instruments } from '../../data/instruments.js';
import { instrumentGettingStarted } from '../../data/instrumentGettingStarted.js';

const warnedMessages = new Set();
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isText = (value) => typeof value === 'string' && value.trim().length > 0;

function warn(message) {
  if (import.meta.env?.DEV && !warnedMessages.has(message)) {
    warnedMessages.add(message);
    console.warn(`[Get Started] ${message}`);
  }
}

function readItems(value, fields, section) {
  if (!Array.isArray(value)) {
    warn(`Missing or invalid ${section}.`);
    return [];
  }
  const ids = new Set();
  return value.filter((item) => {
    if (!isRecord(item) || !fields.every((field) => isText(item[field])) || ids.has(item.id)) {
      warn(`Skipped an invalid or duplicate item in ${section}.`);
      return false;
    }
    ids.add(item.id);
    return true;
  });
}

// Join preparation copy to canonical identity; never silently treat missing essentials as ready.
export function getGettingStartedContent(instrumentId, requestedSetupId) {
  const instrument = instruments.find((item) => item.id === instrumentId);
  const profile = Object.hasOwn(instrumentGettingStarted, instrumentId)
    ? instrumentGettingStarted[instrumentId] : null;
  if (!instrument || !isRecord(profile)) {
    warn(`No preparation profile for ${instrumentId}.`);
    return null;
  }

  const setups = profile.setups === undefined ? [] : readItems(profile.setups, ['id', 'label', 'description'], `${instrumentId} setups`);
  if (profile.setups !== undefined && setups.length === 0) return null;
  const requestedSetup = setups.find((item) => item.id === requestedSetupId);
  if (setups.length > 0 && requestedSetupId && !requestedSetup) {
    warn(`Unknown preparation setup for ${instrumentId}.`);
    return null;
  }
  const setup = requestedSetup ?? setups[0];
  const source = setup ?? profile;
  const equipmentSource = isRecord(source.equipment) ? source.equipment : {};
  const equipment = Object.fromEntries(['essential', 'recommended', 'optional'].map((category) => [
    category, readItems(equipmentSource[category], ['id', 'name', 'description'], `${instrumentId} ${category} equipment`),
  ]));
  const readinessChecklist = readItems(source.readinessChecklist, ['id', 'label'], `${instrumentId} readiness`)
    .map((item) => ({
      id: item.id,
      label: item.label,
      description: isText(item.description) ? item.description : undefined,
      required: item.required !== false,
    }));

  // An incomplete required list must not allow accidental completion. Optional copy may be absent.
  if (equipment.essential.length === 0 || equipment.essential.length !== equipmentSource.essential?.length
    || readinessChecklist.length === 0 || readinessChecklist.length !== source.readinessChecklist?.length
    || !readinessChecklist.some((item) => item.required)) {
    warn(`Preparation requirements for ${instrumentId} are incomplete.`);
    return null;
  }

  return {
    id: instrument.id,
    name: instrument.name,
    intro: isText(profile.intro) ? profile.intro : 'Get your equipment and practice space ready before your first lesson.',
    setups: setups.map(({ id, label, description }) => ({ id, label, description })),
    setupId: setup?.id ?? null,
    equipment,
    readinessChecklist,
    ...Object.fromEntries(['practiceEnvironment', 'setupSteps', 'careAndSafety', 'preparation'].map((section) => [
      section, readItems(source[section], ['id', 'title', 'description'], `${instrumentId} ${section}`),
    ])),
  };
}

export function getMissingPreparation(content, checkedEquipment, checkedReadiness) {
  return {
    equipment: content.equipment.essential.filter((item) => !checkedEquipment.includes(item.id)),
    readiness: content.readinessChecklist.filter((item) => item.required && !checkedReadiness.includes(item.id)),
  };
}
