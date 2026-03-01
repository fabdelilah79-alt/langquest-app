/**
 * Placement test questions for determining user's language level.
 * Questions progress from very basic (difficulty 1) to advanced (difficulty 10).
 * Each question is multiple-choice with 4 options.
 */
export const levelTestQuestions = [
  {
    id: 1,
    difficulty: 1,
    question: "What is the English word for '\uD83C\uDFE0'?",
    options: ['House', 'Car', 'Tree', 'Book'],
    correct: 0,
    explanation: "'House' means a building where people live.",
  },
  {
    id: 2,
    difficulty: 2,
    question: "Which color is the sky on a clear day?",
    options: ['Red', 'Green', 'Blue', 'Yellow'],
    correct: 2,
    explanation: "The sky appears 'blue' on a clear, sunny day.",
  },
  {
    id: 3,
    difficulty: 3,
    question: "What number comes after twelve?",
    options: ['Eleven', 'Thirteen', 'Twenty', 'Ten'],
    correct: 1,
    explanation: "'Thirteen' (13) comes directly after 'twelve' (12).",
  },
  {
    id: 4,
    difficulty: 4,
    question: "Choose the correct sentence:",
    options: [
      'She go to school every day.',
      'She goes to school every day.',
      'She going to school every day.',
      'She gone to school every day.',
    ],
    correct: 1,
    explanation:
      "Third person singular (she/he/it) requires the verb form 'goes' in present simple tense.",
  },
  {
    id: 5,
    difficulty: 5,
    question: "What is the past tense of 'buy'?",
    options: ['Buyed', 'Buied', 'Bought', 'Boughted'],
    correct: 2,
    explanation: "'Buy' is an irregular verb. Its past tense is 'bought', not 'buyed'.",
  },
  {
    id: 6,
    difficulty: 6,
    question: "Complete: 'If I ___ rich, I would travel the world.'",
    options: ['am', 'was', 'were', 'be'],
    correct: 2,
    explanation:
      "In the second conditional (unreal present), we use 'were' for all subjects: 'If I were...'",
  },
  {
    id: 7,
    difficulty: 7,
    question: "What does the idiom 'break the ice' mean?",
    options: [
      'To destroy something frozen',
      'To start a conversation in a social setting',
      'To solve a difficult problem',
      'To end a relationship',
    ],
    correct: 1,
    explanation:
      "'Break the ice' means to initiate conversation or ease tension in a social situation.",
  },
  {
    id: 8,
    difficulty: 8,
    question: "Choose the correct relative clause: 'The book ___ I borrowed was excellent.'",
    options: ['who', 'whom', 'which', 'whose'],
    correct: 2,
    explanation:
      "'Which' is used for things (the book). 'Who/whom' are for people, and 'whose' shows possession.",
  },
  {
    id: 9,
    difficulty: 9,
    question:
      "Which sentence uses the subjunctive mood correctly?",
    options: [
      'I suggest that he goes early.',
      'I suggest that he go early.',
      'I suggest that he went early.',
      'I suggest that he is going early.',
    ],
    correct: 1,
    explanation:
      "After 'suggest', the subjunctive uses the base form of the verb: 'suggest that he go' (not 'goes').",
  },
  {
    id: 10,
    difficulty: 10,
    question:
      "What does 'The company's policy is tantamount to discrimination' mean?",
    options: [
      'The policy is superior to discrimination.',
      'The policy is essentially equivalent to discrimination.',
      'The policy prevents discrimination.',
      'The policy is unrelated to discrimination.',
    ],
    correct: 1,
    explanation:
      "'Tantamount to' means virtually the same as or equivalent to. It implies the policy is, in effect, discrimination.",
  },
];
