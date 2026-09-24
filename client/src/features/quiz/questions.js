// Stable option values are independent of the copy shown in the quiz.
export const questions = [
  {
    id: 'music',
    title: 'What kind of music are you most interested in playing?',
    helper: 'Choose all the styles that sound like you.',
    multiple: true,
    options: [
      { value: 'rockAlternative', label: 'Rock / Alternative' },
      { value: 'pop', label: 'Pop' },
      { value: 'metal', label: 'Metal' },
      { value: 'jazzBlues', label: 'Jazz / Blues' },
      { value: 'classical', label: 'Classical' },
      { value: 'rnbFunk', label: 'R&B / Funk' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    id: 'role',
    title: 'What sounds most appealing to you?',
    helper: 'Choose the role you would enjoy most right now.',
    multiple: false,
    options: [
      { value: 'melodiesSolos', label: 'Playing melodies and solos' },
      { value: 'chordsAccompaniment', label: 'Playing chords and accompanying songs' },
      { value: 'rhythmGroove', label: 'Creating rhythm and groove' },
      { value: 'mixedRoles', label: 'A mix of several roles' },
    ],
  },
  {
    id: 'noise',
    title: 'How important is keeping noise low?',
    helper: 'Think about where you are likely to practice.',
    multiple: false,
    options: [
      { value: 'veryImportant', label: 'Very important' },
      { value: 'somewhatImportant', label: 'Somewhat important' },
      { value: 'notImportant', label: 'Not important' },
    ],
  },
  {
    id: 'budget',
    title: 'What is your approximate starting budget?',
    helper: 'A rough range is enough for now.',
    multiple: false,
    options: [
      { value: 'under200', label: 'Under $200' },
      { value: 'from200To400', label: '$200–$400' },
      { value: 'from400To700', label: '$400–$700' },
      { value: 'over700', label: '$700+' },
    ],
  },
  {
    id: 'portability',
    title: 'How important is portability?',
    helper: 'Consider whether you want to bring your instrument along.',
    multiple: false,
    options: [
      { value: 'veryImportant', label: 'Very important' },
      { value: 'somewhatImportant', label: 'Somewhat important' },
      { value: 'notImportant', label: 'Not important' },
    ],
  },
  {
    id: 'goal',
    title: 'What best describes your goal?',
    helper: 'Choose all that feel right to you.',
    multiple: true,
    options: [
      { value: 'playForMyself', label: 'Play songs for myself' },
      { value: 'playWithOthers', label: 'Play with other musicians' },
      { value: 'writeMusic', label: 'Write music' },
      { value: 'performSolo', label: 'Perform on my own' },
      { value: 'singWhilePlaying', label: 'Sing while I play' },
      { value: 'casualHobby', label: 'Learn casually as a hobby' },
    ],
  },
];
