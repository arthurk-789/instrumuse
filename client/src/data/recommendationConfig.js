// Starting weights and thresholds are product assumptions, not research-backed constants.
// Keep tuning values here so the recommendation functions remain independent of them.
export const categoryWeights = {
  musical: 0.3,
  practical: 0.25,
  goals: 0.2,
  learning: 0.1,
  lifestyle: 0.1,
  beginnerExperience: 0.05,
};

export const questionWeightTiers = { core: 1, supporting: 0.55, nuance: 0.25 };

export const recommendationConfig = {
  neutralScore: 0.5,
  musicalMix: { genres: 0.55, musicalRoles: 0.45 },
  cost: {
    fitAtMinimum: 0.6,
    fitBelowMinimum: 0.1,
  },
  constraints: {
    highImportance: 0.8,
    highDesire: 0.8,
    budgetBelowMinimumPenalty: 0.18,
    missingHeadphonesPenalty: 0.3,
    spaceEfficiencyThreshold: 0.5,
    spacePenalty: 0.16,
    naturalVolumeThreshold: 0.7,
    poorVolumeControlThreshold: 0.5,
    noisePenalty: 0.18,
    maxTotalPenalty: 0.55,
  },
  interactions: {
    highImportance: 0.7,
    apartmentLoudPenalty: 0.05,
    singingSongwritingBonus: 0.04,
    bandGenreBonus: 0.04,
    maxBonus: 0.1,
    maxPenalty: 0.1,
  },
  confidence: {
    fullPreferenceCount: 8,
    fullImportanceTotal: 6,
    countWeight: 0.45,
    categoryWeight: 0.35,
    importanceWeight: 0.2,
    conflictPenalty: 0.15,
    moderateThreshold: 0.35,
    highThreshold: 0.7,
  },
  explanation: { minimumImpact: 0.01, maxItemsPerSide: 4 },
  // Add refinements after the original fit so they never dilute core categories.
  discovery: { classBonus: 0.1, refinementScale: 0.09, maxRefinementAdjustment: 0.09, matchCount: 3 },
};

// These are domain attribute names, not quiz labels. A quiz adapter can map changing
// question wording to this stable preference vocabulary later.
export const preferenceKeys = {
  genres: ['rock', 'pop', 'metal', 'blues', 'jazz', 'classical', 'rnb', 'funk', 'folkCountry', 'electronic'],
  musicalRoles: ['melodicRole', 'harmonicRole', 'rhythmicRole', 'bassRole', 'singingAccompaniment', 'songwritingUtility', 'soloPotential', 'ensemblePotential'],
  practical: ['startingCost', 'ongoingCost', 'portability', 'spaceEfficiency', 'naturalVolume', 'volumeControl', 'headphoneSupport', 'setupSimplicity', 'maintenanceSimplicity', 'durability'],
  learning: ['initialAccessibility', 'earlyProgressSpeed', 'technicalCeiling', 'coordinationDemand', 'fingerDexterityDemand', 'limbIndependenceDemand', 'rhythmDemand', 'readingDependency', 'theoryDependency', 'physicalDemand'],
  lifestyle: ['shortSessionSuitability', 'casualLearningSuitability', 'selfTeachingSuitability', 'apartmentSuitability', 'travelSuitability', 'sharedSpaceSuitability', 'lowFrictionPractice'],
  goals: ['playSongs', 'playInBand', 'performSolo', 'songwriting', 'musicProduction', 'improvisation', 'accompanyVocals', 'compose', 'jamWithOthers', 'casualHobby'],
  beginnerExperience: ['physicalComfort', 'lowInitialFrustration', 'tuningSimplicity', 'lowEquipmentDependence', 'feedbackClarity', 'recognizableMusicAccessibility'],
};

export const factorLabels = {
  genres: {
    rock: 'Rock compatibility', pop: 'Pop compatibility', metal: 'Metal compatibility',
    blues: 'Blues compatibility', jazz: 'Jazz compatibility', classical: 'Classical compatibility',
    rnb: 'R&B compatibility', funk: 'Funk compatibility', folkCountry: 'Folk / country compatibility',
    electronic: 'Electronic compatibility',
  },
  musicalRoles: {
    melodicRole: 'Melody and lead role', harmonicRole: 'Chords and harmony',
    rhythmicRole: 'Rhythm and groove', bassRole: 'Bass role',
    singingAccompaniment: 'Singing accompaniment', songwritingUtility: 'Songwriting utility',
    soloPotential: 'Standalone playing', ensemblePotential: 'Group playing',
  },
  practical: {
    startingCost: 'Starting budget fit', ongoingCost: 'Ongoing affordability',
    portability: 'Portability', spaceEfficiency: 'Space fit', naturalVolume: 'Natural volume',
    volumeControl: 'Practice volume control', headphoneSupport: 'Headphone practice',
    setupSimplicity: 'Simple setup', maintenanceSimplicity: 'Simple maintenance',
    durability: 'Durability',
  },
  learning: {
    initialAccessibility: 'First-step accessibility', earlyProgressSpeed: 'Early progress',
    technicalCeiling: 'Long-term depth', coordinationDemand: 'Coordination fit',
    fingerDexterityDemand: 'Finger dexterity fit', limbIndependenceDemand: 'Limb coordination fit',
    rhythmDemand: 'Rhythm demand fit', readingDependency: 'Notation fit',
    theoryDependency: 'Theory fit', physicalDemand: 'Physical demand fit',
  },
  lifestyle: {
    shortSessionSuitability: 'Short practice sessions', casualLearningSuitability: 'Casual learning',
    selfTeachingSuitability: 'Self-guided learning', apartmentSuitability: 'Apartment living',
    travelSuitability: 'Travel', sharedSpaceSuitability: 'Shared spaces',
    lowFrictionPractice: 'Easy-to-start practice',
  },
  goals: {
    playSongs: 'Playing songs', playInBand: 'Playing in a band', performSolo: 'Solo performance',
    songwriting: 'Songwriting', musicProduction: 'Music production', improvisation: 'Improvisation',
    accompanyVocals: 'Accompanying vocals', compose: 'Composition',
    jamWithOthers: 'Jamming with others', casualHobby: 'Casual hobby',
  },
  beginnerExperience: {
    physicalComfort: 'Physical comfort', lowInitialFrustration: 'Early learning friction',
    tuningSimplicity: 'Tuning simplicity', lowEquipmentDependence: 'Equipment simplicity',
    feedbackClarity: 'Clear feedback', recognizableMusicAccessibility: 'Recognizable songs early',
  },
};
