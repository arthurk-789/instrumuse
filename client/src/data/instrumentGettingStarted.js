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
    description: 'Check stands, clamps, and pedals before use. Tighten as the maker directs. Excessive force can damage hardware.',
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
        { id: 'audio-solution', name: 'Amplifier or headphone/audio solution', description: 'Makes the guitar\'s electrical signal audible. Headphones need a compatible amp or device. They do not plug straight into a typical guitar.' },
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
        { id: 'capo', name: 'Capo', description: 'An accessory used in some songs later, but not needed to begin.' },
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
      { id: 'tuning', title: 'Tuning is a regular check', description: 'Plan to check tuning before playing. Having a tuner nearby keeps preparation simple.' },
      { id: 'amplification', title: 'Your sound setup matters', description: 'Electric guitar normally needs amplification or a compatible monitoring device to produce its familiar sound.' },
      { id: 'controls', title: 'Volume and gain are different', description: 'Volume concerns output level. Gain concerns signal amplification and can affect sound character. Detailed controls can wait.' },
      { id: 'consumables', title: 'Some small items wear out', description: 'Strings and picks gradually wear and eventually need replacement. Spare items are helpful, not a reason to delay your first step.' },
      { id: 'seated-standing', title: 'Seated or standing is fine', description: 'Either can work. For now, choose a safe, comfortable space. Playing technique belongs in lessons.' },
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
      { id: 'pedal', title: 'Connect a pedal if you use one', description: 'Follow your keyboard manual for pedal compatibility and connection order. Some models need the pedal connected before power-on.' },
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
      { id: 'four-strings', title: 'A simple four-string starting point', description: 'This preparation assumes four strings. Basses with other configurations exist, but are not needed to begin.' },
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
  violin: {
    intro: 'Prepare your violin, bow, and a clear practice space. This is a gentle setup check, not a bowing or tuning lesson.',
    equipment: {
      essential: [
        { id: 'violin', name: 'Violin', description: 'A standard beginner violin in usable condition, with its strings and bridge intact.' },
        { id: 'bow', name: 'Bow', description: 'A compatible bow with usable hair. Follow its maker\'s preparation guidance.' },
        { id: 'case', name: 'Violin case', description: 'A secure, protective home for the violin and bow during storage and transport.' },
        { id: 'rosin', name: 'Rosin', description: 'Suitable rosin helps the bow hair grip the strings. Use only as needed, following the product guidance.' },
        { id: 'tuner', name: 'Tuner or reliable tuning method', description: 'A suitable tuner helps check pitch. Ask an instructor or shop for help if tuning adjustments are unfamiliar.' },
      ],
      recommended: [
        { id: 'shoulder-rest', name: 'Shoulder rest', description: 'An accessory some players use for support and comfort. It is not required to complete this preparation.' },
        { id: 'music-stand', name: 'Music stand', description: 'Keeps future lesson materials visible without crowding the violin or bow.' },
        { id: 'cloth', name: 'Cleaning cloth', description: 'A suitable soft, dry cloth for gently removing rosin dust after use.' },
        { id: 'spare-strings', name: 'Spare strings', description: 'A compatible set for eventual wear or breakage. Have unfamiliar string changes handled with guidance.' },
      ],
      optional: [
        { id: 'practice-mute', name: 'Practice mute', description: 'A compatible mute can reduce acoustic volume, but does not make a violin silent. Follow its fitting instructions.' },
      ],
    },
    practiceEnvironment: [
      { id: 'bow-clearance', title: 'Leave room for the bow', description: 'Keep generous clearance around you, away from walls, furniture, people, and anything the bow could strike.' },
      { id: 'comfortable-space', title: 'Choose a comfortable position', description: 'Leave enough room to stand or sit safely. If using a chair, make sure it is stable and does not restrict the instrument.' },
      { id: 'acoustic-volume', title: 'Plan for acoustic sound', description: 'Choose a place and practice time that suit housemates and neighbors. A practice mute reduces volume but does not provide silent practice.' },
      { id: 'case-placement', title: 'Keep the case secure', description: 'Open the case on a stable surface and plan a safe place for it during practice, away from feet and walking paths.' },
      { id: 'music-stand', title: 'Place materials within sight', description: 'If using a music stand, position it where materials are visible without reducing bow clearance.' },
    ],
    setupSteps: [
      { id: 'open-case', title: 'Open the case securely', description: 'Place the case flat on a stable surface and open it fully before handling the instrument.' },
      { id: 'remove-carefully', title: 'Lift out the violin and bow gently', description: 'Release the case fastenings as intended. Handle both carefully and avoid touching the bow hair unnecessarily.' },
      { id: 'inspect', title: 'Look over strings, bridge, and bow', description: 'Check for obvious damage or anything displaced. If the bridge, strings, or bow look wrong, ask an instructor or shop before use. Do not attempt a repair.' },
      { id: 'prepare-bow', title: 'Prepare the bow as directed', description: 'Follow the maker\'s guidance for bow tension and rosin if needed. Never overtighten the bow or apply excessive rosin. Ask for help if unsure.' },
      { id: 'shoulder-rest', title: 'Fit a shoulder rest if you use one', description: 'Attach a compatible rest gently according to its instructions. It is a recommended accessory, not a requirement to begin.' },
      { id: 'tuning-check', title: 'Have your tuning method ready', description: 'Use your tuner to check pitch. Do not force tuning pegs or make unfamiliar adjustments. Get guidance when needed.' },
      { id: 'space-check', title: 'Check your bow clearance', description: 'Confirm your chosen space leaves room around the instrument and bow before your lesson begins.' },
      { id: 'store-case', title: 'Put the case out of the way', description: 'Keep the empty case secure and accessible, where it will not become a trip hazard or be knocked over.' },
    ],
    careAndSafety: [
      { id: 'secure-storage', title: 'Prevent falls and protect in transit', description: 'Never leave the violin or bow where it could slide or fall. Use the fitted case for transport and secure storage.' },
      { id: 'environment', title: 'Avoid environmental extremes', description: 'Keep the instrument away from extreme heat, cold, and humidity. Follow the maker\'s care guidance rather than leaving it in a hot or cold vehicle.' },
      { id: 'bow-care', title: 'Care for the bow hair', description: 'For a conventional bow, loosen the hair after use as the maker directs. Avoid touching the hair excessively and never overtighten it.' },
      { id: 'rosin-dust', title: 'Remove excess rosin gently', description: 'Use a suitable soft, dry cloth to gently wipe rosin dust from the instrument after use. Avoid household cleaners and keep liquids away.' },
      { id: 'tuning-pegs', title: 'Do not force tuning pegs', description: 'If a peg resists, slips, or feels unfamiliar, ask an instructor or instrument shop. Forced adjustments can damage the instrument.' },
      { id: 'professional-help', title: 'Leave repairs to an experienced person', description: 'Bridge movement, damaged strings, and bow problems may need an instructor or shop. Preparation is not repair training.' },
    ],
    preparation: [
      { id: 'tuning', title: 'Tuning is a regular check', description: 'A standard violin has four strings commonly tuned G, D, A, E. This is orientation only. Tuning technique will come with guidance.' },
      { id: 'pitch', title: 'Pitch is not marked by frets', description: 'The fingerboard has no frets, so accurate pitch placement develops over time. There is no fingering exercise to complete here.' },
      { id: 'early-sound', title: 'Your first sound can take patience', description: 'Bow coordination and a clear tone develop with practice. Early sound is not a measure of your long-term potential.' },
      { id: 'ownership', title: 'The bow is part of the routine', description: 'Rosin, bow hair, strings, and the bridge need care. Keep your case and basic supplies ready without buying every accessory.' },
      { id: 'volume', title: 'Acoustic volume has limits', description: 'A standard violin does not have a headphone output or electronic volume control. Plan considerate practice times even if using a mute.' },
    ],
    readinessChecklist: [
      { id: 'have-violin', label: 'I have my violin.', required: true },
      { id: 'have-bow', label: 'I have a usable bow.', required: true },
      { id: 'have-rosin', label: 'I have suitable rosin.', required: true },
      { id: 'have-tuner', label: 'I have a reliable tuning method.', required: true },
      { id: 'have-case', label: 'I have a safe case for storage and transport.', required: true },
      { id: 'bow-clearance', label: 'I have enough clear space to use the bow safely.', required: true },
      { id: 'instrument-ready', label: 'My instrument and bow appear ready for use.', required: true },
    ],
  },
  saxophone: {
    intro: 'Gather your saxophone setup, prepare the reed and strap, and plan for acoustic volume. This starting point assumes a beginner alto saxophone.',
    equipment: {
      essential: [
        { id: 'saxophone', name: 'Saxophone', description: 'A usable saxophone. This preparation uses alto saxophone as the common beginner reference point.' },
        { id: 'mouthpiece', name: 'Mouthpiece', description: 'A compatible mouthpiece is required, even when it is already included with the instrument.' },
        { id: 'ligature', name: 'Ligature', description: 'The compatible fitting that holds the reed against the mouthpiece. It may be included in your setup.' },
        { id: 'reeds', name: 'Usable reeds', description: 'At least one undamaged reed suitable for your mouthpiece and beginner setup.' },
        { id: 'neck-strap', name: 'Neck strap', description: 'A compatible, secure strap helps support the instrument\'s weight while you hold it.' },
        { id: 'case', name: 'Saxophone case', description: 'A fitted case protects the instrument and delicate keywork during transport and storage.' },
      ],
      recommended: [
        { id: 'extra-reeds', name: 'Extra reeds', description: 'Reeds wear and can chip. Keep a few compatible replacements available.' },
        { id: 'swab', name: 'Cleaning swab', description: 'Use a swab appropriate for the instrument or component, following its maker\'s cleaning directions.' },
        { id: 'cork-grease', name: 'Cork grease', description: 'Suitable grease can help a cork connection when needed. Use sparingly as directed, rather than forcing a tight fit.' },
        { id: 'music-stand', name: 'Music stand', description: 'Keeps future lesson materials visible without crowding the instrument.' },
        { id: 'reed-case', name: 'Reed case or suitable storage', description: 'Protects reeds between uses and allows appropriate drying according to the reed maker\'s guidance.' },
      ],
      optional: [
        { id: 'mouthpiece-cap', name: 'Mouthpiece cap', description: 'A compatible cap helps protect the mouthpiece and reed when not in use.' },
        { id: 'instrument-stand', name: 'Saxophone stand', description: 'A compatible, stable stand can provide a secure temporary resting place. The case remains important for storage.' },
        { id: 'cloth', name: 'Cleaning cloth', description: 'A suitable soft cloth for gently wiping the exterior without catching delicate keywork.' },
      ],
    },
    practiceEnvironment: [
      { id: 'room', title: 'Leave space around the instrument', description: 'Allow room to hold the saxophone safely without striking furniture, walls, or other people.' },
      { id: 'acoustic-volume', title: 'Plan for natural volume', description: 'Saxophone can be loud and has no normal headphone practice mode. Choose a suitable location and time, with considerate distance from others.' },
      { id: 'case-placement', title: 'Give the case a safe place', description: 'Open the case securely on a stable surface. Keep it away from walking paths, and avoid leaving the instrument standing unsecured.' },
      { id: 'comfort', title: 'Keep the space comfortable', description: 'Choose a comfortable area with good airflow and room to stand or sit without crowding the instrument.' },
      { id: 'music-stand', title: 'Keep materials visible', description: 'If using a music stand, position it where future lesson materials are easy to see, with clear space for the saxophone.' },
    ],
    setupSteps: [
      { id: 'open-case', title: 'Open the case securely', description: 'Place it flat on a stable surface and open it fully. Keep small components together where they cannot roll or fall.' },
      { id: 'neck-and-body', title: 'Join the neck and body gently', description: 'Follow your model\'s assembly instructions. Hold sturdy parts rather than delicate keys, and never force a tight connection.' },
      { id: 'mouthpiece', title: 'Fit the mouthpiece carefully', description: 'Follow the maker\'s guidance for the cork connection and compatible cork grease if needed. Stop and get help rather than forcing the mouthpiece onto the neck.' },
      { id: 'reed', title: 'Prepare a usable reed', description: 'Check for damage, then moisten and position the reed according to its manufacturer\'s guidance. Reed preparation can differ by material.' },
      { id: 'ligature', title: 'Secure the reed with its ligature', description: 'Follow the mouthpiece and ligature instructions. Secure it gently without excessive tightening or damaging the reed.' },
      { id: 'strap', title: 'Put the neck strap in place', description: 'Prepare a compatible strap as directed, keeping the instrument supported safely in your hands.' },
      { id: 'strap-connection', title: 'Check the strap connection', description: 'Attach the strap to the instrument\'s designated ring and check that the clip is secure before allowing it to take weight. Continue supporting the instrument with your hands.' },
      { id: 'final-check', title: 'Check the assembled setup', description: 'Confirm the reed, mouthpiece, and neck appear correctly secured and that keywork is unobstructed. If anything looks misaligned or damaged, ask an instructor or shop.' },
    ],
    careAndSafety: [
      { id: 'strap-safety', title: 'Use the strap and keep a secure hold', description: 'Use the neck strap while holding or playing, check its clip, and support the instrument with your hands. Do not leave it hanging unattended.' },
      { id: 'delicate-keys', title: 'Protect the keywork', description: 'Avoid gripping or pressing delicate keys during assembly and storage. Do not force connections or attempt to bend or repair keywork.' },
      { id: 'dry-after-use', title: 'Dry the instrument after use', description: 'Follow your model\'s guidance for swabbing the body, neck, and mouthpiece with appropriate tools. Never force a swab through a tight opening.' },
      { id: 'reed-care', title: 'Remove and store the reed', description: 'After playing, remove the reed carefully and clean, dry, and store it as its manufacturer directs. Replace damaged or unusable reeds.' },
      { id: 'case-storage', title: 'Protect it in its case', description: 'Disassemble and secure the saxophone as instructed for storage and transport. Never leave it standing unsupported where it could fall.' },
      { id: 'liquids', title: 'Keep other liquids away', description: 'Keep drinks and spills away from the instrument and case. Only use cleaning products and methods approved for the relevant component.' },
    ],
    preparation: [
      { id: 'alto-reference', title: 'Alto is the reference point here', description: 'Alto saxophone is a common beginner starting point. Other saxophones exist, but this preparation does not require choosing another model.' },
      { id: 'reed-routine', title: 'Reeds are a normal consumable', description: 'A usable reed is part of the sound setup. Reeds need care and periodic replacement, even when the saxophone itself is in good condition.' },
      { id: 'early-sound', title: 'Tone develops over time', description: 'Beginners can often produce recognizable notes relatively early. Tone, embouchure, and breath control develop with lessons. No technique is required here.' },
      { id: 'acoustic-volume', title: 'Plan around acoustic volume', description: 'A standard saxophone is not a silent-practice instrument. A suitable practice location matters more than expecting a mute to provide headphone-like quiet.' },
      { id: 'cleaning-routine', title: 'Allow time to put it away', description: 'Reed care, drying, and secure case storage are part of each session. Have basic cleaning supplies ready before your first lesson.' },
    ],
    readinessChecklist: [
      { id: 'have-saxophone', label: 'I have my saxophone.', required: true },
      { id: 'have-mouthpiece-ligature', label: 'I have a compatible mouthpiece and ligature.', required: true },
      { id: 'have-reed', label: 'I have at least one usable reed.', required: true },
      { id: 'have-strap', label: 'I have a secure, compatible neck strap.', required: true },
      { id: 'have-cleaning-supplies', label: 'I have basic cleaning supplies and know where to find the care instructions.', required: true },
      { id: 'have-case', label: 'I have a safe case for storage and transport.', required: true },
      { id: 'space-ready', label: 'My practice space is suitable for the instrument\'s volume.', required: true },
    ],
  },
  // Standard G-C-E-A tuning: https://www.fender.com/articles/setup/how-to-tune-a-ukulele
  ukulele: {
    intro: 'A soprano or concert ukulele, a way to check tuning, and a comfortable spot are enough to get ready.',
    equipment: {
      essential: [
        { id: 'ukulele', name: 'Ukulele', description: 'A standard four-string soprano or concert ukulele in usable condition.' },
        { id: 'tuner', name: 'Tuner or reliable tuning method', description: 'Use a tuning method that can check all four strings for your instrument.' },
      ],
      recommended: [
        { id: 'case', name: 'Gig bag or case', description: 'A fitted bag or case protects the ukulele when you store it or take it with you.' },
        { id: 'strap', name: 'Ukulele strap', description: 'Use a strap if you want extra support. Check which attachment style fits your instrument.' },
        { id: 'spare-strings', name: 'Spare strings', description: 'Choose a set intended for your ukulele size and tuning.' },
        { id: 'stand', name: 'Ukulele stand', description: 'A secure place to rest a small instrument between sessions.' },
      ],
      optional: [
        { id: 'cloth', name: 'Soft cleaning cloth', description: 'Handy for a gentle wipe before putting the instrument away.' },
      ],
    },
    practiceEnvironment: [
      { id: 'space', title: 'Choose a comfortable corner', description: 'You do not need much room, but keep enough space to hold the instrument without hitting furniture.' },
      { id: 'storage', title: 'Have a safe place to set it down', description: 'Choose a stand, case, or secure surface away from foot traffic and edges.' },
      { id: 'volume', title: 'Consider shared spaces', description: 'Ukulele does not need amplification, but people nearby can still hear it. Pick a time and place that work for your household.' },
    ],
    setupSteps: [
      { id: 'inspect', title: 'Look over the instrument', description: 'Check that all four strings are present and that the bridge and tuning machines look secure. Ask a shop to check anything loose or damaged.' },
      { id: 'tuning-check', title: 'Have your tuning method ready', description: 'Confirm which tuning your model uses before checking pitch. A full tuning lesson comes later.' },
      { id: 'place-supplies', title: 'Keep the essentials close', description: 'Place the tuner nearby and clear a safe spot for the instrument and anything you brought with it.' },
    ],
    careAndSafety: stringInstrumentCare,
    preparation: [
      { id: 'standard-tuning', title: 'Know your usual tuning', description: 'G, C, E, A is common on soprano and concert ukuleles. Check your model if you are unsure, since other sizes and setups may differ.' },
      { id: 'string-settling', title: 'Expect to check tuning regularly', description: 'New strings can take time to settle, so it is normal to check the tuning often at first.' },
      { id: 'acoustic-setup', title: 'Keep the setup simple', description: 'A typical acoustic ukulele needs no cables, amp, or power supply.' },
    ],
    readinessChecklist: [
      { id: 'have-ukulele', label: 'I have a usable ukulele with four strings.', required: true },
      { id: 'have-tuner', label: 'I have a reliable tuning method.', required: true },
      { id: 'space-ready', label: 'I have a comfortable practice spot and a safe place to put my ukulele.', required: true },
    ],
  },
  // Assembly: https://manual.yamaha.com/bo/flute_assist_attachment/astfl/en/ASTFL_ug_en_003_002.html
  // Cleaning: https://www.yamaha.com/en/musical_instrument_guide/flute/maintenance/
  flute: {
    intro: 'Get the three sections of a standard C concert flute ready and plan for safe assembly, cleaning, and storage.',
    equipment: {
      essential: [
        { id: 'flute', name: 'Concert flute', description: 'A usable C flute with a headjoint, body, and footjoint.' },
        { id: 'case', name: 'Flute case', description: 'Use a fitted case that holds each section securely and protects the keywork.' },
        { id: 'cleaning-tool', name: 'Flute cleaning rod and cloth or suitable swab', description: 'Use the cleaning tool specified for your flute to remove moisture from inside the tube.' },
      ],
      recommended: [
        { id: 'music-stand', name: 'Music stand', description: 'Keeps future lesson materials visible and leaves your hands free.' },
        { id: 'cloth', name: 'Soft exterior cleaning cloth', description: 'Use a suitable soft cloth to wipe the outside gently without pressing the keys.' },
      ],
      optional: [
        { id: 'case-cover', name: 'Case cover', description: 'Adds an outer layer of protection when carrying your fitted case.' },
      ],
    },
    practiceEnvironment: [
      { id: 'side-clearance', title: 'Leave room beside you', description: 'A concert flute extends sideways. Make sure it will clear walls, furniture, and people nearby.' },
      { id: 'acoustic-volume', title: 'Pick a suitable practice time', description: 'The sound can carry into nearby rooms, particularly in a quiet home. A standard flute has no headphone output.' },
      { id: 'case-area', title: 'Set the case on a stable surface', description: 'Open it flat, away from edges, and keep the small cleaning supplies where you can find them.' },
    ],
    setupSteps: [
      { id: 'identify-sections', title: 'Identify the three sections', description: 'Locate the headjoint, body, and footjoint before taking them out. Lift the sections by sturdy areas rather than by the keys.' },
      { id: 'join-sections', title: 'Fit the sections gently', description: 'Follow your model’s instructions to join and align the sections. Avoid pressure on the keys or lip plate, and stop if the joints resist.' },
      { id: 'ready-cleaning', title: 'Set out your cleaning tool', description: 'Have a flute-safe swab or a rod with the appropriate cloth ready before the session.' },
    ],
    careAndSafety: [
      { id: 'dry', title: 'Remove moisture after use', description: 'Follow the maker’s directions to dry the inside of each section. If using a cleaning rod, cover the tip with the specified cloth so bare metal does not scrape the flute.' },
      { id: 'protect-keys', title: 'Protect the keys and pads', description: 'Avoid grabbing the keywork, touching the pads, or using household cleaners. Have stiff keys or tight joints checked rather than forcing them.' },
      { id: 'store', title: 'Return the sections to the case', description: 'Once clean and dry, put each section in its fitted slot. Do not leave loose supplies where they might press against the keys.' },
    ],
    preparation: [
      { id: 'reed-free', title: 'There are no reeds to buy', description: 'The headjoint contains the opening that makes sound possible, so you do not need a separate reed or detachable mouthpiece.' },
      { id: 'alignment', title: 'Learn your model’s alignment marks', description: 'If your flute has alignment marks, check the manual for what they mean. A teacher or shop can confirm the setup if you are unsure.' },
    ],
    readinessChecklist: [
      { id: 'have-flute', label: 'I have all three sections of my flute and a fitted case.', required: true },
      { id: 'have-cleaning-tool', label: 'I have a compatible cleaning rod and cloth or flute swab.', required: true },
      { id: 'assembly-ready', label: 'I can identify the sections and assemble them without force.', required: true },
      { id: 'space-ready', label: 'My practice space has enough side clearance.', required: true },
    ],
  },
  // Assembly and care: https://uk.yamaha.com/files/download/other_assets/0/335910/clarinet_en_om_b0.pdf
  clarinet: {
    intro: 'Set out your B-flat clarinet, mouthpiece, ligature, and reed. Get familiar with assembly and how to put it away.',
    equipment: {
      essential: [
        { id: 'clarinet', name: 'B-flat clarinet', description: 'A usable clarinet with a barrel, upper and lower joints, and bell.' },
        { id: 'mouthpiece', name: 'Mouthpiece', description: 'A mouthpiece that fits your B-flat clarinet and works with the reeds you have.' },
        { id: 'ligature', name: 'Ligature', description: 'A fitting that secures the reed to the mouthpiece. Choose one compatible with your mouthpiece.' },
        { id: 'reeds', name: 'Usable clarinet reeds', description: 'At least one undamaged reed suitable for your mouthpiece. Ask a teacher about a suitable starting strength if needed.' },
        { id: 'case', name: 'Clarinet case', description: 'A fitted, protective case with space for the disassembled instrument.' },
      ],
      recommended: [
        { id: 'extra-reeds', name: 'Extra reeds', description: 'Reeds are consumable, so keep compatible replacements handy.' },
        { id: 'cork-grease', name: 'Cork grease', description: 'Use a small amount as directed if corked joints feel tight. Grease does not fix damaged cork.' },
        { id: 'swab', name: 'Clarinet cleaning swab', description: 'A correctly sized swab helps dry the inside after a session. Follow your maker’s instructions.' },
        { id: 'music-stand', name: 'Music stand', description: 'Keeps future lesson materials upright at a comfortable distance.' },
      ],
      optional: [
        { id: 'reed-case', name: 'Reed case', description: 'Provides a protected place to store reeds as their maker recommends.' },
        { id: 'mouthpiece-cap', name: 'Mouthpiece cap', description: 'Protects the mouthpiece and, during a short break, can help keep the reed tip from catching on something.' },
      ],
    },
    practiceEnvironment: [
      { id: 'assembly-space', title: 'Set aside a stable assembly spot', description: 'Make room for the open case and small parts on a clean, stable surface.' },
      { id: 'room', title: 'Leave space in front of you', description: 'Give the assembled clarinet and its bell room to clear your chair, stand, or desk.' },
      { id: 'volume', title: 'Plan for acoustic sound', description: 'A clarinet is audible to others and does not have native headphone support. Choose a time and place that work for your space.' },
    ],
    setupSteps: [
      { id: 'inspect', title: 'Check the sections and joint corks', description: 'Make sure the sections, mouthpiece, and ligature are present. Have loose or crumbling corks inspected rather than forcing a poor fit.' },
      { id: 'assemble', title: 'Assemble as the maker directs', description: 'Pay special attention to how the bridge keys meet between the upper and lower joints. Ask for a demonstration if you are not sure how to avoid bending them.' },
      { id: 'reed', title: 'Prepare a reed and ligature', description: 'Check the reed for damage. Follow the reed maker’s preparation directions and the mouthpiece instructions to fit it securely.' },
    ],
    careAndSafety: [
      { id: 'reed-care', title: 'Take the reed off after playing', description: 'Clean and store the reed according to its maker’s directions. Handle it carefully and avoid touching the thin tip.' },
      { id: 'dry', title: 'Dry the bore and mouthpiece', description: 'Use the method and swab size your model calls for. Never force a swab if it catches or seems too large.' },
      { id: 'key-care', title: 'Avoid pressure on keywork', description: 'Do not squeeze or bend keys while packing up. Keep all sections secure in their case and follow care instructions for your body material.' },
    ],
    preparation: [
      { id: 'reed-compatibility', title: 'Reeds and mouthpieces need to fit', description: 'Clarinet and saxophone reeds are not interchangeable just because both instruments use one reed.' },
      { id: 'storage-routine', title: 'Leave a little time to put it away', description: 'Include careful drying and disassembly in your plans, even after a short session.' },
    ],
    readinessChecklist: [
      { id: 'have-clarinet', label: 'I have my clarinet and fitted case.', required: true },
      { id: 'have-mouthpiece-ligature', label: 'I have a compatible mouthpiece and ligature.', required: true },
      { id: 'have-reed', label: 'I have at least one usable clarinet reed.', required: true },
      { id: 'assembly-ready', label: 'I know how to check joint alignment or have someone to show me.', required: true },
      { id: 'space-ready', label: 'I have a suitable practice and assembly space.', required: true },
    ],
  },
  // Mouthpiece fitting and upkeep: https://data.yamaha.com/files/download/other_assets/8/326908/trumpet_en_om_b0.pdf
  trumpet: {
    intro: 'Prepare a standard B-flat trumpet and its mouthpiece, then choose a place that suits its acoustic volume.',
    equipment: {
      essential: [
        { id: 'trumpet', name: 'B-flat trumpet', description: 'A usable trumpet with working valves and slides.' },
        { id: 'mouthpiece', name: 'Trumpet mouthpiece', description: 'Use a mouthpiece that fits your trumpet’s receiver.' },
        { id: 'case', name: 'Trumpet case', description: 'A fitted case keeps the bell, valves, and other parts protected in storage and during transport.' },
      ],
      recommended: [
        { id: 'valve-oil', name: 'Valve oil', description: 'Use oil suitable for your model to keep the valves moving freely.' },
        { id: 'cleaning-supplies', name: 'Trumpet cleaning supplies', description: 'A suitable mouthpiece brush and soft cloth help with routine care. Follow your model’s cleaning directions.' },
        { id: 'music-stand', name: 'Music stand', description: 'Holds lesson materials without taking up the space in front of your bell.' },
      ],
      optional: [
        { id: 'practice-mute', name: 'Practice mute', description: 'A compatible practice mute can reduce volume but does not make the instrument silent. It is not needed for setup.' },
      ],
    },
    practiceEnvironment: [
      { id: 'volume', title: 'Plan where loud sound works', description: 'Trumpet sound projects strongly. Look for a suitable practice room and a time that does not disrupt people around you.' },
      { id: 'bell-clearance', title: 'Leave space in front of the bell', description: 'Keep the instrument clear of walls and furniture, and avoid pointing the bell directly toward anyone nearby.' },
      { id: 'case-area', title: 'Choose a secure place for the case', description: 'Open the case on a stable surface so the instrument and mouthpiece cannot slide or roll away.' },
    ],
    setupSteps: [
      { id: 'inspect', title: 'Check the valves and slides', description: 'Look for visible damage and check that the valves move freely. Ask a teacher or repair shop to look at any stuck parts rather than forcing them.' },
      { id: 'mouthpiece', title: 'Fit the mouthpiece gently', description: 'Seat the compatible mouthpiece in its receiver without forcing or striking it. If it sticks, have a technician remove it.' },
      { id: 'care-prep', title: 'Know the basic care points', description: 'Locate the water key and inspect the valve oil and cleaning guidance for your model before using unfamiliar products.' },
    ],
    careAndSafety: [
      { id: 'moisture', title: 'Empty condensation after use', description: 'Use the water key as directed and dry the instrument before storage. Ask someone to demonstrate slide care before removing slides for cleaning.' },
      { id: 'valve-care', title: 'Use the right oil in the right place', description: 'Follow the maker’s guidance for valve oil and slide lubricants. Do not force valves or mix unfamiliar lubricants.' },
      { id: 'case-care', title: 'Store it with the mouthpiece removed', description: 'Return the trumpet and mouthpiece to their own case compartments and keep the bell clear of loose accessories.' },
    ],
    preparation: [
      { id: 'direct-sound', title: 'The trumpet makes its own sound', description: 'A standard trumpet needs no reed, amplifier, or cable. Its loud acoustic sound is an important part of planning your practice.' },
      { id: 'maintenance', title: 'Smooth valves need routine care', description: 'Oil and cleaning are part of upkeep. A teacher or shop can show you what your model needs without a playing exercise.' },
    ],
    readinessChecklist: [
      { id: 'have-trumpet', label: 'I have a usable trumpet and fitted case.', required: true },
      { id: 'have-mouthpiece', label: 'I have a compatible mouthpiece and can fit it without force.', required: true },
      { id: 'valves-ready', label: 'The valves move freely and I know where to find the care instructions.', required: true },
      { id: 'space-ready', label: 'My practice space is suitable for the trumpet’s volume.', required: true },
    ],
  },
  drums: {
    intro: 'Prepare a stable kit, a suitable space, and a safe listening environment. Choose the setup you have. Both belong to the same drums journey.',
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
            { id: 'kick-pedal', name: 'Kick pedal', description: 'The pedal that operates the bass drum. Check whether your kit includes it.' },
            { id: 'hi-hat-hardware', name: 'Hi-hat pedal and stand', description: 'The hardware that supports and operates the hi-hat, unless already integrated into your setup.' },
            { id: 'hardware', name: 'Required stands and hardware', description: 'Secure supports, mounts, and clamps for your drums and cymbals.' },
          ],
          recommended: [
            { id: 'hearing-protection', name: 'Hearing protection', description: 'Strongly recommended for loud acoustic practice. Prepare suitable hearing protection before playing. Ordinary headphones are not a substitute.' },
            ...drumEquipmentRecommended,
          ],
          optional: [
            { id: 'extra-cymbals', name: 'Additional cymbals', description: 'Additional cymbals offer more sound options later, but a larger kit is not required to begin.' },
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
          { id: 'hearing-safety', title: 'Protect your hearing', description: 'Use suitable hearing protection around loud acoustic drums. Keep exposure considerate. Stop and seek advice if sound causes discomfort.' },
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
            { id: 'hearing-protection', name: 'Hearing protection', description: 'Useful when the surrounding sound is loud. Safe headphone and monitor levels still matter.' },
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
