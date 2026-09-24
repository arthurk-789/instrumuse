import { questions } from './questions.js';

const genreSignals = {
  rockAlternative: { rock: 1 },
  pop: { pop: 1 },
  metal: { metal: 1 },
  jazzBlues: { jazz: 1, blues: 1 },
  classical: { classical: 1 },
  rnbFunk: { rnb: 1, funk: 1 },
  // "Other" is valid UX input but cannot indicate a specific catalog genre yet.
  other: {},
};

const roleSignals = {
  melodiesSolos: { melodicRole: { desired: 1, importance: 1 } },
  chordsAccompaniment: { harmonicRole: { desired: 1, importance: 1 } },
  rhythmGroove: { rhythmicRole: { desired: 1, importance: 1 } },
  // An open-ended preference for variety should not assert one role as dominant.
  mixedRoles: {
    melodicRole: { desired: 1, importance: 0.6 },
    harmonicRole: { desired: 1, importance: 0.6 },
    rhythmicRole: { desired: 1, importance: 0.6 },
  },
};

const quietPracticeSignals = {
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
  casualHobby: { casualHobby: { desired: 1, importance: 1 } },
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

  return {
    genres,
    musicalRoles: { ...roleSignals[answers.role[0]] },
    practical: {
      ...quietPracticeSignals[answers.noise[0]],
      startingCost: { maximum: budgetMaximums[answers.budget[0]], importance: 1 },
      ...portabilitySignals[answers.portability[0]],
    },
    goals,
  };
}
