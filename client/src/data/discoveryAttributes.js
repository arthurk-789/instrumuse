export const discoveryClasses = {
  'plucked-strings': 'strumming or plucking strings',
  'bowed-strings': 'creating smooth sounds with a bow',
  keys: 'pressing keys to make music',
  percussion: 'playing rhythms with your hands or sticks',
  woodwind: 'shaping sound with your breath',
  brass: 'shaping sound with your breath',
};

export function matchesDiscoveryPreference(instrumentClass, preference) {
  return preference === 'breath'
    ? instrumentClass === 'woodwind' || instrumentClass === 'brass'
    : instrumentClass === preference;
}

// These describe common sounds, not fixed limits on what an instrument can do.
export const soundCharacters = {
  'warm-acoustic': 'Warm and acoustic',
  powerful: 'Strong and projecting',
  'deep-groovy': 'Deep and groovy',
  'smooth-expressive': 'Smooth and expressive',
  'bright-breathy': 'Bright and breathy',
  'punchy-rhythmic': 'Punchy and rhythmic',
  'clear-balanced': 'Clear and balanced',
};
