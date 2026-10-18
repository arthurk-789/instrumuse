import { instruments } from './instruments.js';

// Descriptive browsing content only; this does not affect recommendation scores.
const catalogDetails = {
  'electric-guitar': {
    description: 'An amplified string instrument for riffs, chords, melodies, and solos.',
    pros: [
      'Versatile across rock, blues, metal, pop, and more.',
      'Works well in bands and for solo playing.',
      'Headphone practice is possible with suitable equipment.',
    ],
    considerations: [
      'Usually needs a cable and an amp or audio solution.',
      'Involves more equipment and setup than an acoustic guitar.',
      'Your fingertips may need time to adjust to the strings.',
    ],
  },
  'acoustic-guitar': {
    description: 'A self-contained string instrument often used for songs and singing accompaniment.',
    pros: [
      'Produces sound without an amplifier.',
      'Portable, with a simple basic setup.',
      'Well suited to songwriting and accompanying vocals.',
    ],
    considerations: [
      'Natural acoustic volume is harder to control.',
      'Steel strings can feel firm on fingertips at first.',
      'The body may feel bulky for some players.',
    ],
  },
  'piano-digital-keyboard': {
    description: 'A keyboard instrument for exploring melodies, chords, and full solo arrangements.',
    pros: [
      'Notes have a clear, repeating visual layout.',
      'Useful for harmony, songwriting, and solo playing.',
      'Digital models offer volume control and headphone practice.',
    ],
    considerations: [
      'Full-size setups need dedicated space and stable support.',
      'Generally less convenient to carry than a guitar.',
      'Playing develops coordination between both hands.',
    ],
  },
  'bass-guitar': {
    description: 'A low-pitched string instrument that connects rhythm and harmony in a group.',
    pros: [
      'A central part of a band\'s rhythm and groove.',
      'A repeating fretboard layout to become familiar with.',
      'Headphone practice is possible with suitable equipment.',
    ],
    considerations: [
      'Usually needs a cable and a bass amp or audio solution.',
      'The longer neck can require more reach than a guitar.',
      'Some players prefer its role in a group to playing alone.',
    ],
  },
  violin: {
    description: 'A portable bowed string instrument for expressive melodies, orchestral music, and folk traditions.',
    pros: [
      'Compact and highly portable in its case.',
      'Expressive melodic instrument for solo and ensemble playing.',
      'Broad classical and folk repertoire, with uses in other styles.',
    ],
    considerations: [
      'Clear tone and accurate pitch can take time to develop without frets.',
      'Acoustic volume is not as easily reduced as electronic sound.',
      'Strings, bridge, and bow need regular care.',
    ],
  },
  saxophone: {
    description: 'A reed-driven woodwind for jazz, blues, funk, pop, and ensemble music. Alto is the beginner reference here.',
    pros: [
      'Strong melodic and solo role, including improvisation.',
      'Valuable in bands, ensembles, and horn sections.',
      'Portable in its case compared with larger instrument setups.',
    ],
    considerations: [
      'Naturally loud, without normal headphone practice support.',
      'Needs usable reeds, routine cleaning, and care for delicate keys.',
      'Starting setups can cost more. Tone and breath control develop with practice.',
    ],
  },
  drums: {
    description: 'An acoustic or electronic kit for creating rhythm, groove, and musical energy.',
    pros: [
      'A strong focus on rhythm and playing with others.',
      'Physically engaging, using hands and feet.',
      'Electronic kits offer adjustable sound and headphone use.',
    ],
    considerations: [
      'Acoustic kits are loud, and electronic pads still make noise.',
      'A kit needs floor space and several pieces of equipment.',
      'Coordinating hands and feet takes practice.',
    ],
  },
};

export const instrumentCatalog = instruments
  .filter(({ id }) => catalogDetails[id])
  .map(({ id, name }) => ({ id, name, ...catalogDetails[id] }));
