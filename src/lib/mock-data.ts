export const MOCK_CHATS = [
  {
    role: 'ai',
    content: 'Hello! I am your AI Chemistry Tutor. How can I help you today?',
  },
  {
    role: 'user',
    content: 'What is the molar mass of Water?',
  },
  {
    role: 'ai',
    content: 'The molar mass of water (H₂O) is approximately 18.015 g/mol.',
    explanation: [
      { step: 1, title: 'Identify Atoms', description: 'Water has 2 Hydrogen (H) atoms and 1 Oxygen (O) atom.' },
      { step: 2, title: 'Atomic Weights', description: 'H ≈ 1.008 g/mol, O ≈ 15.999 g/mol.' },
      { step: 3, title: 'Calculate', description: '(2 × 1.008) + (1 × 15.999) = 18.015 g/mol.' },
    ],
  },
];

export const CHEMISTRY_TOPICS = [
  { id: 'stoichiometry', label: 'Stoichiometry' },
  { id: 'thermodynamics', label: 'Thermodynamics' },
  { id: 'organic', label: 'Organic Chemistry' },
  { id: 'kinetics', label: 'Kinetics' },
  { id: 'acid-base', label: 'Acid-Base Equilibria' },
];

export const MOCK_QUIZ = [
  {
    id: 1,
    question: 'What is the chemical formula for Methane?',
    options: ['CH4', 'C2H6', 'CH3OH', 'CO2'],
    correct: 'CH4',
  },
  {
    id: 2,
    question: 'Balance the following: H₂ + O₂ → H₂O',
    type: 'input',
    correct: '2H2 + O2 -> 2H2O',
  },
];
