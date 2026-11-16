import { soundCharacters } from '../../data/discoveryAttributes.js';
import { questions } from './questions.js';

const genreSignals = {
  rockAlternative: { rock: 1 },
  pop: { pop: 1 },
  metal: { metal: 1 },
  jazzBlues: { jazz: 1, blues: 1 },
  classical: { classical: 1 },
  rnbFunk: { rnb: 1, funk: 1 },
  folkCountry: { folkCountry: 1 },
  electronic: { electronic: 1 },
  // "Other" is valid UX input but cannot indicate a specific catalog genre yet.
  other: {},
};

const roleSignals = {
  melodiesSolos: { melodicRole: { desired: 1, importance: 1 } },
  chordsAccompaniment: { harmonicRole: { desired: 1, importance: 1 } },
  rhythmGroove: { rhythmicRole: { desired: 1, importance: 1 } },
  bassLine: { bassRole: { desired: 1, importance: 1 } },
  singerSupport: { singingAccompaniment: { desired: 1, importance: 1 } },
  toneTexture: {},
  // An open-ended preference for variety should not assert one role as dominant.
  mixedRoles: {
    melodicRole: { desired: 1, importance: 0.6 },
    harmonicRole: { desired: 1, importance: 0.6 },
    rhythmicRole: { desired: 1, importance: 0.6 },
  },
};

const quietPracticeSignals = {
  headphonesRequired: {
    headphoneSupport: { desired: 1, importance: 1, required: true },
    volumeControl: { desired: 1, importance: 1 },
    naturalVolume: { desired: 0, importance: 0.8 },
  },
  veryImportant: {
    volumeControl: { desired: 1, importance: 1 },
    naturalVolume: { desired: 0, importance: 0.8 },
  },
  somewhatImportant: {
    volumeControl: { desired: 1, importance: 0.5 },
    naturalVolume: { desired: 0, importance: 0.4 },
  },
  // No quiet-practice preference is different from preferring a loud instrument.
  notImportant: {},
};

const portabilitySignals = {
  veryImportant: { portability: { desired: 1, importance: 1 } },
  somewhatImportant: { portability: { desired: 1, importance: 0.5 } },
  notImportant: {},
};

// USD ceilings, not affordability scores. "Under $200" stays strictly below $200;
// the open-ended $700+ answer uses a conservative $900 finite proxy.
const budgetMaximums = {
  under200: 199,
  from200To400: 400,
  from400To700: 700,
  over700: 900,
};

const goalSignals = {
  playForMyself: { playSongs: { desired: 1, importance: 1 } },
  playWithOthers: { playInBand: { desired: 1, importance: 1 } },
  writeMusic: { songwriting: { desired: 1, importance: 1 } },
  performSolo: { performSolo: { desired: 1, importance: 1 } },
  singWhilePlaying: { accompanyVocals: { desired: 1, importance: 1 } },
  improvise: { improvisation: { desired: 1, importance: 1 }, jamWithOthers: { desired: 1, importance: 0.8 } },
  casualHobby: { casualHobby: { desired: 1, importance: 1 } },
};

// Answer-specific importance is within one question. The tier cap lives in
// recommendationConfig.js, so adding correlated traits doesn't multiply votes.
const prefer = (importance = 1) => ({ desired: 1, importance });
const refinementSignals = {
  space: {
    compact: { practical: { spaceEfficiency: prefer() } },
    smallCorner: { practical: { spaceEfficiency: prefer(0.7) } },
    moderate: { practical: { spaceEfficiency: prefer(0.3) } },
    noConcern: {},
  },
  sound: Object.fromEntries(Object.keys(soundCharacters).map((tag) => [tag, { soundCharacters: { [tag]: prefer() } }])),
  interaction: {
    pluck: { discoveryClasses: { 'plucked-strings': prefer() } },
    keys: { discoveryClasses: { keys: prefer() } },
    bow: { discoveryClasses: { 'bowed-strings': prefer() } },
    strike: { discoveryClasses: { percussion: prefer() } },
    breath: { discoveryClasses: { woodwind: prefer(), brass: prefer() } },
    bass: { musicalRoles: { bassRole: prefer() } },
    noPreference: {},
  },
  upkeep: {
    minimal: { practical: { setupSimplicity: prefer(), maintenanceSimplicity: prefer() } },
    basic: { practical: { setupSimplicity: prefer(0.45), maintenanceSimplicity: prefer(0.35) } },
    gear: { practical: { maintenanceSimplicity: prefer(0.45) } },
    maintenance: {},
    noPreference: {},
  },
  early: {
    recognizable: {
      learning: { earlyProgressSpeed: prefer(), initialAccessibility: prefer(0.7) },
      beginnerExperience: { recognizableMusicAccessibility: prefer() },
    },
    understand: { musicalRoles: { harmonicRole: prefer(0.7) }, learning: { theoryDependency: prefer(0.3) } },
    rhythm: { musicalRoles: { rhythmicRole: prefer() } },
    expressive: { soundCharacters: { 'smooth-expressive': prefer() } },
    challenge: { learning: { technicalCeiling: prefer(0.65), coordinationDemand: prefer(0.35) } },
    casual: { lifestyle: { casualLearningSuitability: prefer(0.55), lowFrictionPractice: prefer(0.45) } },
    notSure: {},
  },
  practice: {
    short: { lifestyle: { shortSessionSuitability: prefer(), lowFrictionPractice: prefer(0.6) } },
    regular: { lifestyle: { lowFrictionPractice: prefer(0.3) } },
    long: {},
    varies: { lifestyle: { shortSessionSuitability: prefer(0.4) } },
    notSure: {},
  },
};

/**
 * Checks the complete quiz answer contract before an engine call. The quiz
 * stores every question's selections as an array of stable option values.
 * Throws TypeError for missing, unknown, duplicate, or malformed selections.
 */
export function validateQuizAnswers(answers) {
  if (answers === null || typeof answers !== 'object' || Array.isArray(answers)) {
    throw new TypeError('Quiz answers must be an object.');
  }

  const questionIds = new Set(questions.map((question) => question.id));
  for (const questionId of Object.keys(answers)) {
    if (!questionIds.has(questionId)) throw new TypeError(`Unknown quiz question: ${questionId}.`);
  }

  for (const question of questions) {
    if (!Object.hasOwn(answers, question.id)) {
      throw new TypeError(`Choose an answer for ${question.id}.`);
    }
    const selected = answers[question.id];
    if (!Array.isArray(selected) || selected.length === 0) {
      throw new TypeError(`Choose an answer for ${question.id}.`);
    }
    if (!question.multiple && selected.length !== 1) {
      throw new TypeError(`Choose one answer for ${question.id}.`);
    }

    const validValues = new Set(question.options.map((option) => option.value));
    const seen = new Set();
    for (const value of selected) {
      if (!validValues.has(value)) {
        throw new TypeError(`Unknown answer for ${question.id}: ${String(value)}.`);
      }
      if (seen.has(value)) throw new TypeError(`Duplicate answer for ${question.id}: ${value}.`);
      seen.add(value);
    }
  }

  return true;
}

/** Returns raw domain preferences understood by calculateRecommendations. */
export function mapQuizAnswersToPreferences(answers) {
  validateQuizAnswers(answers);

  const genres = Object.assign({}, ...answers.music.map((value) => genreSignals[value]));
  const goals = Object.assign({}, ...answers.goal.map((value) => goalSignals[value]));
  const [discoveryClass] = answers.instrumentClass;
  const refinements = questions.flatMap(({ id, tier }) => {
    if (tier === 'core') return [];
    const preferences = refinementSignals[id]?.[answers[id][0]];
    if (!preferences || Object.keys(preferences).length === 0) return [];
    return [{ questionId: id, tier, preferences }];
  });

  return {
    genres,
    musicalRoles: { ...roleSignals[answers.role[0]] },
    practical: {
      ...quietPracticeSignals[answers.noise[0]],
      startingCost: { maximum: budgetMaximums[answers.budget[0]], importance: 1 },
      ...portabilitySignals[answers.portability[0]],
    },
    goals,
    ...(discoveryClass === 'notSure' ? {} : { discoveryClass }),
    ...(refinements.length > 0 ? { refinements } : {}),
  };
}
