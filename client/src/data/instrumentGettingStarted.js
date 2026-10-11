// Practical preparation only: names and IDs come from the canonical instruments
// dataset. These checklists are self-reported, not equipment or safety verification.
// Always follow the equipment manufacturer's setup and care instructions.

const stringInstrumentCare = [
  {
    id: 'safe-storage',
    title: 'Give it a safe home',
    description: 'Use a suitable stand, case, or other secure storage. Do not lean the instrument where it could slide or fall.',
  },
  {
    id: 'environment',
    title: 'Avoid environmental extremes',
    description: 'Keep the instrument away from extreme heat, cold, and humidity. Follow its maker\'s care guidance.',
  },
  {
    id: 'gentle-cleaning',
    title: 'Wipe and put away',
    description: 'Gently wipe strings and body with a suitable soft cloth if needed, keep liquids away, and store safely when finished.',
  },
];

const amplifiedInstrumentCare = [
  ...stringInstrumentCare,
  {
    id: 'cable-handling',
    title: 'Handle connections gently',
    description: 'Lower the output volume before connecting or disconnecting. Hold the cable connector, not the wire, when unplugging.',
  },
  {
    id: 'power-safety',
    title: 'Keep power equipment secure',
    description: 'Use compatible power supplies, keep equipment dry, and leave amplifier ventilation clear. Keep cables out of walking paths.',
  },
];

const drumEquipmentRecommended = [
  { id: 'drum-rug', name: 'Drum rug or non-slip surface', description: 'Helps keep the kit and pedals from moving on a suitable, level floor.' },
  { id: 'extra-sticks', name: 'Extra sticks', description: 'A spare pair is useful when a stick wears out or breaks.' },
  { id: 'practice-pad', name: 'Practice pad', description: 'A separate, lower-volume surface for future practice. It is not needed to set up your kit.' },
];

const drumSharedCare = [
  {
    id: 'stable-hardware',
    title: 'Keep hardware stable',
    description: 'Check stands, clamps, and pedals before use. Tighten as the maker directs; excessive force can damage hardware.',
  },
  {
    id: 'clear-paths',
    title: 'Leave clear movement paths',
    description: 'Keep spare equipment, loose hardware, and any cables away from your feet and the area around the kit.',
  },
];

export const instrumentGettingStarted = {
  'electric-guitar': {
    intro: 'Gather a simple sound setup, make a little room, and get your guitar ready before your first lesson.',
    equipment: {
      essential: [
        { id: 'guitar', name: 'Electric guitar', description: 'Your instrument, in usable condition and ready to connect.' },
        { id: 'instrument-cable', name: 'Instrument cable', description: 'Connects the guitar\'s output jack to an amplifier or compatible audio device.' },
        { id: 'audio-solution', name: 'Amplifier or headphone/audio solution', description: 'Makes the guitar\'s electrical signal audible. Headphones need a compatible amp or device; they do not plug straight into a typical guitar.' },
        { id: 'tuner', name: 'Tuner or reliable tuning method', description: 'A suitable tuner helps you check the strings before playing.' },
      ],
      recommended: [
        { id: 'picks', name: 'Picks', description: 'A small selection gives you a simple starting option for future lessons.' },
        { id: 'strap', name: 'Guitar strap', description: 'Supports the instrument when standing and can add security when seated.' },
        { id: 'safe-storage', name: 'Stand or safe storage', description: 'A secure place to put the guitar between sessions.' },
        { id: 'spare-strings', name: 'Spare strings', description: 'A compatible set for when strings wear out or break.' },
      ],
      optional: [
        { id: 'case', name: 'Gig bag or case', description: 'Protects the guitar during transport and storage.' },
        { id: 'headphones', name: 'Headphones', description: 'Useful for quieter practice when your audio device has a compatible headphone output.' },
        { id: 'capo', name: 'Capo', description: 'An accessory used in some songs later; not needed to begin.' },
        { id: 'cloth', name: 'Cleaning cloth', description: 'A suitable soft cloth for a gentle wipe after use.' },
      ],
    },
    practiceEnvironment: [
      { id: 'room', title: 'Room for you and the guitar', description: 'Allow space for the body and neck, whether you plan to sit or stand. An armless chair can make seated setup easier.' },
      { id: 'power-and-cables', title: 'Power without a trip hazard', description: 'Place the amp or audio device securely near power, with cables away from feet and walking routes.' },
      { id: 'volume', title: 'Choose a considerate volume', description: 'Think about housemates and neighbors. Use compatible headphones if quiet practice matters, at a comfortable listening level.' },
      { id: 'storage', title: 'A safe place between sessions', description: 'Keep a stand, case, or other secure resting place nearby so putting the guitar away is easy.' },
    ],
    setupSteps: [
      { id: 'position', title: 'Position the equipment safely', description: 'Place the guitar and audio equipment in your clear practice area. Check the device manual before connecting.' },
      { id: 'connect-guitar', title: 'Connect the guitar', description: 'With the audio device off and output volume low, connect one end of the instrument cable to the guitar\'s output jack.' },
      { id: 'connect-device', title: 'Connect the audio device', description: 'Connect the other end to the compatible instrument input on your amp or headphone/audio solution.' },
      { id: 'power', title: 'Start with low volume', description: 'Confirm the output volume is low, then power on following the device instructions.' },
      { id: 'sound-check', title: 'Confirm you can hear sound', description: 'Check that the guitar signal is audible through the chosen output. Keep the listening level comfortable.' },
      { id: 'tuning-check', title: 'Have your tuning method ready', description: 'Use your tuner\'s guidance to check that the strings are approximately in tune. A full tuning lesson comes later.' },
      { id: 'cable-check', title: 'Check the cable route', description: 'Leave enough slack for the guitar and keep the cable where it will not be stepped on or pulled.' },
    ],
    careAndSafety: amplifiedInstrumentCare,
    preparation: [
      { id: 'tuning', title: 'Tuning is a regular check', description: 'Plan to check tuning before playing; having a tuner nearby keeps preparation simple.' },
      { id: 'amplification', title: 'Your sound setup matters', description: 'Electric guitar normally needs amplification or a compatible monitoring device to produce its familiar sound.' },
      { id: 'controls', title: 'Volume and gain are different', description: 'Volume concerns output level; gain concerns signal amplification and can affect sound character. Detailed controls can wait.' },
      { id: 'consumables', title: 'Some small items wear out', description: 'Strings and picks gradually wear and eventually need replacement. Spare items are helpful, not a reason to delay your first step.' },
      { id: 'seated-standing', title: 'Seated or standing is fine', description: 'Either can work. For now, choose a safe, comfortable space; playing technique belongs in lessons.' },
    ],
    readinessChecklist: [
      { id: 'have-guitar', label: 'I have my electric guitar.', required: true },
      { id: 'have-audio', label: 'I have an amp or compatible headphone/audio solution.', required: true },
      { id: 'have-cable', label: 'I have an instrument cable.', required: true },
      { id: 'have-tuner', label: 'I have a reliable way to check tuning.', required: true },
      { id: 'space-ready', label: 'My practice space is ready.', required: true },
      { id: 'safe-connections', label: 'My equipment is connected safely and volume starts low.', required: true },
    ],
  },
  'acoustic-guitar': {
    intro: 'A guitar, a tuning method, and a comfortable space are enough for a simple beginning. No amplifier is needed.',
    equipment: {
      essential: [
        { id: 'guitar', name: 'Acoustic guitar', description: 'Your instrument creates sound through its body, without an amplifier.' },
        { id: 'tuner', name: 'Tuner or reliable tuning method', description: 'A suitable tuner lets you check the strings before playing.' },
      ],
      recommended: [
        { id: 'picks', name: 'Picks', description: 'A few picks give you a simple option for future lessons.' },
        { id: 'strap', name: 'Guitar strap', description: 'Provides support if you choose to play standing and may help secure the guitar while seated.' },
        { id: 'safe-storage', name: 'Stand or safe storage', description: 'Gives the guitar a stable place between sessions.' },
        { id: 'spare-strings', name: 'Spare strings', description: 'Keep a compatible set available for eventual wear or breakage.' },
      ],
      optional: [
        { id: 'capo', name: 'Capo', description: 'Useful for some songs later, but not required for setup or first lessons.' },
        { id: 'case', name: 'Gig bag or case', description: 'Helps protect the guitar when storing or transporting it.' },
        { id: 'cloth', name: 'Cleaning cloth', description: 'A suitable soft cloth for gentle cleaning after use.' },
      ],
    },
    practiceEnvironment: [
      { id: 'chair', title: 'A comfortable, open seat', description: 'If sitting, choose a stable chair without restrictive armrests. Leave room for the guitar body and neck.' },
      { id: 'storage', title: 'Safe placement nearby', description: 'Prepare a stand, case, or another secure resting place instead of leaning the guitar against furniture.' },
      { id: 'shared-space', title: 'Consider acoustic volume', description: 'Sound comes directly from the instrument. Pick a practice time and location that work for your shared space.' },
    ],
    setupSteps: [
      { id: 'unpack', title: 'Take the guitar out safely', description: 'Remove it from storage with care and put the case or bag out of the way.' },
      { id: 'inspect', title: 'Give it a quick look', description: 'Check for obvious damage or loose parts. If something seems unsafe, have it checked before use.' },
      { id: 'tuning-check', title: 'Check tuning readiness', description: 'Have your tuner ready and check that the strings are approximately in tune using its guidance. Detailed tuning instruction comes later.' },
      { id: 'practice-location', title: 'Prepare your practice spot', description: 'Check the chair is stable and there is enough clear space for you and the guitar.' },
      { id: 'accessories', title: 'Keep small items close', description: 'Place your tuner and any picks within reach, where they will not get lost.' },
    ],
    careAndSafety: stringInstrumentCare,
    preparation: [
      { id: 'tuning', title: 'Check tuning before playing', description: 'Strings can drift out of tune between sessions, so make a quick tuning check part of preparation.' },
      { id: 'string-wear', title: 'Strings do not last forever', description: 'Strings naturally wear and eventually need replacement. Tuning and replacement are different tasks.' },
      { id: 'body-resonance', title: 'The body makes the sound audible', description: 'The guitar body resonates with string vibration, so no amplifier is required for normal use.' },
      { id: 'electronics', title: 'Electronics are an extra option', description: 'Some acoustic guitars include pickups or controls for amplified use. Those features are optional for this beginning.' },
    ],
    readinessChecklist: [
      { id: 'have-guitar', label: 'I have my acoustic guitar.', required: true },
      { id: 'have-tuner', label: 'I have a reliable tuning method.', required: true },
      { id: 'space-ready', label: 'I have a safe, comfortable place to practice.', required: true },
      { id: 'safe-storage', label: 'I have a safe place to store my guitar.', required: true },
      { id: 'ready-to-begin', label: 'I have checked the instrument and am ready to begin.', required: true },
    ],
  },
  'piano-digital-keyboard': {
    intro: 'Secure your keyboard, connect the essentials, and make a comfortable space for your first lesson.',
    equipment: {
      essential: [
        { id: 'keyboard', name: 'Digital keyboard', description: 'A working digital keyboard or digital piano for your first lessons.' },
        { id: 'power', name: 'Compatible power supply', description: 'Use the power source specified for your keyboard. Do not substitute an incompatible adapter.' },
        { id: 'stable-support', name: 'Stable surface or keyboard stand', description: 'Support the keyboard securely on a level surface rated for its size and weight.' },
      ],
      recommended: [
        { id: 'seat', name: 'Bench or appropriate chair', description: 'A stable seat at a suitable height, with room for your legs.' },
        { id: 'sustain-pedal', name: 'Sustain pedal', description: 'A compatible pedal for lessons that use sustained sound. It is not required to check your basic setup.' },
        { id: 'headphones', name: 'Headphones', description: 'A compatible pair can make practice easier in shared spaces. The output location and connector depend on the model.' },
      ],
      optional: [
        { id: 'music-stand', name: 'Music stand', description: 'Useful for learning materials if your keyboard does not have one built in.' },
        { id: 'dust-cover', name: 'Dust cover', description: 'Helps keep dust off the keyboard when it is switched off and not in use.' },
        { id: 'dedicated-stand', name: 'Dedicated stand upgrade', description: 'An option for later if a stable temporary surface already meets your needs.' },
      ],
    },
    practiceEnvironment: [
      { id: 'secure-position', title: 'Secure the keyboard first', description: 'Use level, stable support. Make sure the keyboard cannot slide or tip and that the stand is locked as instructed.' },
      { id: 'seat-and-legroom', title: 'Leave room to sit comfortably', description: 'Choose a stable seat at a suitable height with clear legroom, including space for a pedal if used.' },
      { id: 'power', title: 'Keep power within reach', description: 'Use a nearby suitable outlet and route the cable safely, without stretching it across walking paths.' },
      { id: 'quiet-option', title: 'Plan a quiet option', description: 'Keep compatible headphones nearby if needed. Otherwise choose a comfortable speaker volume for your space.' },
    ],
    setupSteps: [
      { id: 'support', title: 'Check the support', description: 'Place the keyboard securely on its stand or surface and check that it is stable.' },
      { id: 'power', title: 'Connect the correct power source', description: 'With the keyboard off, connect its compatible supply according to the manufacturer\'s instructions.' },
      { id: 'pedal', title: 'Connect a pedal if you use one', description: 'Follow your keyboard manual for pedal compatibility and connection order; some models need the pedal connected before power-on.' },
      { id: 'low-volume', title: 'Start with low volume', description: 'Turn the output volume down before switching on.' },
      { id: 'power-on', title: 'Switch on and check sound', description: 'Power on and test that keys produce sound. This is only a setup check, not a playing exercise.' },
      { id: 'headphones', title: 'Use headphones if needed', description: 'Lower the volume before connecting compatible headphones to the specified output. Its location varies by brand and model.' },
      { id: 'listening-level', title: 'Set a comfortable listening level', description: 'Bring the output to a comfortable, safe level for speakers or headphones.' },
    ],
    careAndSafety: [
      { id: 'liquids', title: 'Keep liquids away', description: 'Put drinks and other liquids away from the keys, controls, and power connections.' },
      { id: 'support-and-cables', title: 'Check support and cables', description: 'Keep the keyboard secure, manage power and pedal cables safely, and never pull a plug out by its wire.' },
      { id: 'ventilation', title: 'Leave ventilation clear', description: 'If your model has ventilation openings, do not block them. Follow the maker\'s positioning guidance.' },
      { id: 'shutdown', title: 'Switch off and protect', description: 'Turn off as instructed when finished. Use a suitable dust cover if desired, once the keyboard is off.' },
    ],
    preparation: [
      { id: 'octaves', title: 'The key pattern repeats', description: 'Keyboard notes repeat across groups called octaves. Recognizing and playing them belongs in your lessons.' },
      { id: 'electronic-volume', title: 'You control the output level', description: 'Digital keyboards have electronic volume control, with headphones available on compatible models.' },
      { id: 'sustain', title: 'A pedal changes sound duration', description: 'A sustain pedal lets notes continue sounding after keys are released. Its use will be introduced later.' },
      { id: 'key-feel', title: 'Different keyboards feel different', description: 'Weighted, semi-weighted, and unweighted keys offer different resistance. Your first setup does not need every premium feature.' },
    ],
    readinessChecklist: [
      { id: 'keyboard-secure', label: 'My keyboard is supported securely.', required: true },
      { id: 'power-connected', label: 'The correct power source is connected.', required: true },
      { id: 'seat-ready', label: 'I have a stable, appropriate seat and legroom.', required: true },
      { id: 'sound-ready', label: 'Sound works and volume is comfortable.', required: true },
      { id: 'safe-cables', label: 'Power and any pedal cables are safely placed.', required: true },
      { id: 'headphones-available', label: 'Headphones are available if I need quiet practice.', required: false },
    ],
  },
  'bass-guitar': {
    intro: 'Prepare your bass, a compatible sound setup, and enough space to begin comfortably.',
    equipment: {
      essential: [
        { id: 'bass', name: 'Bass guitar', description: 'This starting setup assumes a conventional four-string bass in usable condition.' },
        { id: 'instrument-cable', name: 'Instrument cable', description: 'Carries the bass signal to a compatible amplifier or audio device.' },
        { id: 'audio-solution', name: 'Bass amp or headphone/audio solution', description: 'Use equipment suitable for bass. Headphones require a compatible audio device rather than a direct connection to a typical bass.' },
        { id: 'tuner', name: 'Tuner', description: 'A tuner suitable for bass helps check the instrument before playing.' },
      ],
      recommended: [
        { id: 'strap', name: 'Bass strap', description: 'Supports the instrument and helps keep it secure when standing.' },
        { id: 'stand', name: 'Stand or safe storage', description: 'Choose a stand or storage solution suitable for the bass\'s size.' },
        { id: 'spare-strings', name: 'Spare strings', description: 'A compatible set is useful when strings eventually need replacement.' },
      ],
      optional: [
        { id: 'picks', name: 'Picks', description: 'Some bassists use picks and others use their fingers. Picks are an option, not an essential purchase.' },
        { id: 'headphones', name: 'Headphones', description: 'Useful for quiet practice through a compatible bass audio device.' },
        { id: 'case', name: 'Gig bag or case', description: 'Protects the bass during storage and transport.' },
        { id: 'cloth', name: 'Cleaning cloth', description: 'A suitable soft cloth for gentle wiping after use.' },
      ],
    },
    practiceEnvironment: [
      { id: 'neck-space', title: 'Allow room for the longer neck', description: 'Leave clearance around the bass body and neck, with room for you and any amplifier.' },
      { id: 'power-and-cables', title: 'Place the amp and cables safely', description: 'Keep the amp stable near suitable power. Route cables away from your feet and walking paths.' },
      { id: 'volume', title: 'Plan for shared-space volume', description: 'Keep listening levels comfortable. A compatible headphone solution can help reduce sound in your room.' },
      { id: 'storage', title: 'Prepare a secure resting place', description: 'Use a suitable stand, case, or safe storage rather than leaning the bass against furniture.' },
    ],
    setupSteps: [
      { id: 'position', title: 'Position the bass safely', description: 'Prepare your clear practice area and keep the amp or audio device stable.' },
      { id: 'connect', title: 'Connect the bass and audio device', description: 'With the device off and output low, connect an instrument cable from the bass output to a compatible instrument input.' },
      { id: 'low-volume', title: 'Confirm the volume starts low', description: 'Check the output volume before switching on. Follow the equipment\'s connection and power instructions.' },
      { id: 'power', title: 'Power on', description: 'Switch on the amp or compatible audio solution as directed by its manufacturer.' },
      { id: 'signal-check', title: 'Check the sound path', description: 'Confirm the bass signal is audible through your chosen output at a comfortable level.' },
      { id: 'tuning-check', title: 'Check tuning readiness', description: 'Use your bass-compatible tuner to check the strings. Detailed tuning guidance belongs in the learning stage.' },
      { id: 'clear-cables', title: 'Make a final space check', description: 'Leave slack for the instrument and keep cables where they will not be stepped on or pulled.' },
    ],
    careAndSafety: amplifiedInstrumentCare,
    preparation: [
      { id: 'tuning', title: 'Tuning is part of preparation', description: 'Check tuning before playing. Strings can change pitch even when the instrument has been stored.' },
      { id: 'rhythm', title: 'Bass often connects with drums', description: 'The bass commonly supports the rhythm and the low end of a group. Playing those roles comes later.' },
      { id: 'amplification', title: 'Plan a compatible sound output', description: 'Bass usually needs amplification or another suitable monitoring solution to be heard as intended.' },
      { id: 'four-strings', title: 'A simple four-string starting point', description: 'This preparation assumes four strings; basses with other configurations exist, but are not needed to begin.' },
      { id: 'string-replacement', title: 'Tuning is not string replacement', description: 'Bass strings eventually wear, but replacement is much less frequent than everyday tuning checks.' },
    ],
    readinessChecklist: [
      { id: 'have-bass', label: 'I have my bass guitar.', required: true },
      { id: 'have-audio', label: 'I have a bass amp or compatible audio solution.', required: true },
      { id: 'have-cable', label: 'I have an instrument cable.', required: true },
      { id: 'have-tuner', label: 'I have a tuner suitable for bass.', required: true },
      { id: 'space-ready', label: 'My practice area has room for the bass and safe cable routes.', required: true },
      { id: 'safe-connections', label: 'My equipment is connected safely and volume starts low.', required: true },
    ],
  },
  drums: {
    intro: 'Prepare a stable kit, a suitable space, and a safe listening environment. Choose the setup you have; both belong to the same drums journey.',
    setups: [
      {
        id: 'acoustic',
        label: 'Acoustic kit',
        description: 'An acoustic kit makes sound directly and can be very loud. Hearing protection is an important safety preparation.',
        equipment: {
          essential: [
            { id: 'kit', name: 'Acoustic drum kit', description: 'A usable beginner kit with its required drums and cymbals.' },
            { id: 'sticks', name: 'Drumsticks', description: 'A suitable pair in good condition, ready for your first lesson.' },
            { id: 'throne', name: 'Drum throne', description: 'A stable drum seat that supports you securely.' },
            { id: 'kick-pedal', name: 'Kick pedal', description: 'The pedal that operates the bass drum; check whether your kit includes it.' },
            { id: 'hi-hat-hardware', name: 'Hi-hat pedal and stand', description: 'The hardware that supports and operates the hi-hat, unless already integrated into your setup.' },
            { id: 'hardware', name: 'Required stands and hardware', description: 'Secure supports, mounts, and clamps for your drums and cymbals.' },
          ],
          recommended: [
            { id: 'hearing-protection', name: 'Hearing protection', description: 'Strongly recommended for loud acoustic practice. Prepare suitable hearing protection before playing; ordinary headphones are not a substitute.' },
            ...drumEquipmentRecommended,
          ],
          optional: [
            { id: 'extra-cymbals', name: 'Additional cymbals', description: 'More sound options later; a larger kit is not required for a beginning.' },
            { id: 'dampening', name: 'Dampening accessories', description: 'Can change drum resonance, but do not replace hearing protection or considerate practice planning.' },
            { id: 'stick-bag', name: 'Stick bag or storage', description: 'Keeps sticks together and out of walking paths.' },
          ],
        },
        practiceEnvironment: [
          { id: 'space', title: 'Give the whole kit room', description: 'Allow a larger clear area than a handheld instrument, with ventilation and room to move around the throne, pedals, and stands.' },
          { id: 'floor', title: 'Start with stable flooring', description: 'Use a level floor and a suitable non-slip rug if needed. Position stands so they cannot easily tip or slide.' },
          { id: 'hearing', title: 'Prepare hearing protection', description: 'Acoustic drums can reach harmful sound levels. Have suitable hearing protection ready before loud playing.' },
          { id: 'neighbors', title: 'Plan around other people', description: 'Discuss timing with housemates and consider neighbors. A rug or dampening accessory does not make an acoustic kit silent.' },
        ],
        setupSteps: [
          { id: 'kit-stability', title: 'Check drums and stands', description: 'Follow the kit instructions and confirm drums, cymbals, mounts, and stand legs are stable.' },
          { id: 'throne', title: 'Secure the throne', description: 'Check the seat and height adjustment are firmly secured on a level surface.' },
          { id: 'pedals', title: 'Check the pedals and hardware', description: 'Confirm the kick pedal and hi-hat hardware are safely positioned and secured as instructed.' },
          { id: 'clear-space', title: 'Clear loose equipment', description: 'Move unused hardware and other items out of foot and movement paths.' },
          { id: 'hearing-and-sticks', title: 'Prepare protection and sticks', description: 'Use suitable hearing protection before any loud playing, and have an undamaged pair of sticks ready.' },
        ],
        careAndSafety: [
          { id: 'hearing-safety', title: 'Protect your hearing', description: 'Use suitable hearing protection around loud acoustic drums. Keep exposure considerate; stop and seek advice if sound causes discomfort.' },
          ...drumSharedCare,
          { id: 'cymbal-stands', title: 'Check cymbal stand balance', description: 'Keep stands stable and supports arranged as directed. Avoid placing cymbals where they could easily be knocked over.' },
        ],
        preparation: [
          { id: 'loudness', title: 'Acoustic drums are physically loud', description: 'There is no electronic volume control for the kit itself. Hearing protection and your practice location matter.' },
          { id: 'components', title: 'A kit is several pieces working together', description: 'Drums, cymbals, pedals, stands, and your throne each need a stable place before lessons begin.' },
          { id: 'kit-differences', title: 'Acoustic and electronic kits differ', description: 'They feel and sound different, but both can be a starting point. This is still the same drums journey.' },
          { id: 'stability', title: 'Stability comes before playing', description: 'Pedal placement and secure hardware reduce avoidable movement. Playing instruction will come in the Learn stage.' },
        ],
        readinessChecklist: [
          { id: 'kit-stable', label: 'My kit, cymbals, and stands are stable.', required: true },
          { id: 'have-sticks', label: 'I have drumsticks in usable condition.', required: true },
          { id: 'throne-secure', label: 'My drum throne is secure.', required: true },
          { id: 'pedals-safe', label: 'Pedals and required hardware are positioned safely.', required: true },
          { id: 'hearing-ready', label: 'I have suitable hearing protection for acoustic playing.', required: true },
          { id: 'space-ready', label: 'My space and practice timing are suitable for acoustic drums.', required: true },
        ],
      },
      {
        id: 'electronic',
        label: 'Electronic kit',
        description: 'Headphones can reduce amplified sound, but pad taps and pedal impact still make noise and vibration in shared spaces.',
        equipment: {
          essential: [
            { id: 'kit', name: 'Electronic drum kit', description: 'A usable kit with pads, rack, and the pedals or controllers its design requires.' },
            { id: 'module', name: 'Drum module', description: 'The kit\'s sound unit receives pad signals and provides the audio output. It is often included with the kit.' },
            { id: 'power', name: 'Compatible power supply', description: 'Use the module\'s specified power source and follow its connection instructions.' },
            { id: 'sticks', name: 'Drumsticks', description: 'A suitable, undamaged pair compatible with your pad manufacturer\'s guidance.' },
            { id: 'throne', name: 'Drum throne', description: 'A stable seat with its adjustment secured.' },
            { id: 'audio-output', name: 'Headphones or compatible monitor', description: 'A compatible output solution lets you hear the module. Keep volume at a comfortable, safe level.' },
          ],
          recommended: drumEquipmentRecommended,
          optional: [
            { id: 'hearing-protection', name: 'Hearing protection', description: 'Useful when the surrounding sound is loud; safe headphone and monitor levels still matter.' },
            { id: 'extra-pads', name: 'Additional compatible cymbal pads', description: 'An expansion option only if supported by your module. It is not needed to begin.' },
            { id: 'vibration-dampening', name: 'Compatible dampening accessories', description: 'May help with pedal vibration, but do not remove all noise reaching neighbors.' },
            { id: 'stick-bag', name: 'Stick bag or storage', description: 'Keeps sticks accessible without leaving them in movement paths.' },
          ],
        },
        practiceEnvironment: [
          { id: 'space', title: 'Allow space for the complete kit', description: 'Leave room for the rack, throne, pedals, and safe movement, with comfortable ventilation.' },
          { id: 'floor', title: 'Keep rack and pedals stable', description: 'Use level flooring and a suitable non-slip rug if needed. Check that supports cannot easily tip or slide.' },
          { id: 'neighbors', title: 'Plan for impact noise', description: 'Headphones reduce amplified volume, not pad taps or pedal vibration. Consider shared floors, housemates, and practice times.' },
          { id: 'power-and-cables', title: 'Organize power and pad cables', description: 'Keep the module securely placed near suitable power. Route every cable away from feet and walking paths.' },
          { id: 'volume', title: 'Choose a safe listening level', description: 'Start module output low and keep headphones or a compatible monitor at a comfortable level.' },
        ],
        setupSteps: [
          { id: 'rack', title: 'Check rack, pads, and throne', description: 'Follow the kit instructions and confirm all supports, clamps, pedals, and the seat are secure.' },
          { id: 'module-and-power', title: 'Connect the module safely', description: 'With power off, connect pad cables and the specified power supply as directed by the manufacturer.' },
          { id: 'output', title: 'Connect your sound output', description: 'Connect compatible headphones or a monitor to the specified output, following its connection instructions.' },
          { id: 'low-volume', title: 'Start with low output', description: 'Turn output volume down before powering on the kit and any connected audio equipment as instructed.' },
          { id: 'pad-check', title: 'Confirm the pads respond', description: 'Check that the module receives pad input and produces sound at a comfortable level. No playing exercise is needed yet.' },
          { id: 'cables', title: 'Make a final cable check', description: 'Keep cables secure with enough slack for the equipment, and leave no trip hazards around the kit.' },
        ],
        careAndSafety: [
          ...drumSharedCare,
          { id: 'liquids', title: 'Keep electronics dry', description: 'Keep liquids away from the module, power supply, and connections. Switch off and store as the maker directs.' },
          { id: 'listening-safety', title: 'Protect your hearing', description: 'Headphones and monitors can still be too loud. Keep listening levels comfortable and use hearing protection where surrounding noise requires it.' },
          { id: 'cable-care', title: 'Treat cables gently', description: 'Hold connectors, not wires, when unplugging. Keep power and pad cables clear of pedals and walking routes.' },
        ],
        preparation: [
          { id: 'not-silent', title: 'Electronic does not mean silent', description: 'Pad taps and pedal impacts remain audible and can travel through floors even when you use headphones.' },
          { id: 'components', title: 'The module is part of the setup', description: 'Pads send signals to the sound module, which needs power and a compatible listening output.' },
          { id: 'kit-differences', title: 'The feel and sound can differ', description: 'Acoustic and electronic kits respond differently. Both fit this same drums preparation stage.' },
          { id: 'stability', title: 'Pedal position and stability matter', description: 'Secure the rack, throne, and pedals before playing. Beats and sticking belong in future lessons.' },
        ],
        readinessChecklist: [
          { id: 'kit-stable', label: 'My rack, pads, and required hardware are stable.', required: true },
          { id: 'have-sticks', label: 'I have suitable drumsticks.', required: true },
          { id: 'throne-secure', label: 'My throne and pedals are secure.', required: true },
          { id: 'power-ready', label: 'The module and correct power source are connected safely.', required: true },
          { id: 'sound-ready', label: 'My headphones or monitor work at a comfortable level.', required: true },
          { id: 'space-ready', label: 'My space, impact noise, and cable routes are considered.', required: true },
        ],
      },
    ],
  },
};
