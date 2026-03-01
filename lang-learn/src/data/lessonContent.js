/**
 * Sample lesson content for the language learning app demo.
 *
 * All content uses English as the target language with simple translations.
 * In a real app, content would be loaded from a backend for the chosen language.
 */

// ---------------------------------------------------------------------------
// Vocabulary Items (50+)
// ---------------------------------------------------------------------------

export const vocabularyItems = [
  // Food & Cooking
  { word: 'apple', translation: 'manzana', pronunciation: '/\u02C8\u00E6p.\u0259l/', example: 'I eat an apple every morning.', category: 'food' },
  { word: 'bread', translation: 'pan', pronunciation: '/br\u025Bd/', example: 'She bought fresh bread from the bakery.', category: 'food' },
  { word: 'water', translation: 'agua', pronunciation: '/\u02C8w\u0254\u02D0.t\u0259r/', example: 'Can I have a glass of water?', category: 'food' },
  { word: 'rice', translation: 'arroz', pronunciation: '/ra\u026As/', example: 'Rice is a staple food in many countries.', category: 'food' },
  { word: 'chicken', translation: 'pollo', pronunciation: '/\u02C8t\u0283\u026Ak.\u026An/', example: 'We had grilled chicken for dinner.', category: 'food' },
  { word: 'coffee', translation: 'caf\u00E9', pronunciation: '/\u02C8k\u0252f.i/', example: 'I need my morning coffee.', category: 'food' },
  { word: 'sugar', translation: 'az\u00FAcar', pronunciation: '/\u02C8\u0283\u028A\u0261.\u0259r/', example: 'Do you take sugar in your tea?', category: 'food' },
  { word: 'milk', translation: 'leche', pronunciation: '/m\u026Alk/', example: 'The milk is in the fridge.', category: 'food' },

  // Family
  { word: 'mother', translation: 'madre', pronunciation: '/\u02C8m\u028C\u00F0.\u0259r/', example: 'My mother is a teacher.', category: 'family' },
  { word: 'father', translation: 'padre', pronunciation: '/\u02C8f\u0251\u02D0.\u00F0\u0259r/', example: 'His father works at the hospital.', category: 'family' },
  { word: 'sister', translation: 'hermana', pronunciation: '/\u02C8s\u026As.t\u0259r/', example: 'My sister is older than me.', category: 'family' },
  { word: 'brother', translation: 'hermano', pronunciation: '/\u02C8br\u028C\u00F0.\u0259r/', example: 'I have two brothers.', category: 'family' },
  { word: 'grandmother', translation: 'abuela', pronunciation: '/\u02C8\u0261r\u00E6nd.m\u028C\u00F0.\u0259r/', example: 'My grandmother makes the best cookies.', category: 'family' },
  { word: 'uncle', translation: 't\u00EDo', pronunciation: '/\u02C8\u028C\u014B.k\u0259l/', example: 'Uncle Tom visited us last weekend.', category: 'family' },

  // Colors
  { word: 'red', translation: 'rojo', pronunciation: '/r\u025Bd/', example: 'She wore a red dress.', category: 'colors' },
  { word: 'blue', translation: 'azul', pronunciation: '/blu\u02D0/', example: 'The sky is blue today.', category: 'colors' },
  { word: 'green', translation: 'verde', pronunciation: '/\u0261ri\u02D0n/', example: 'The grass is green in spring.', category: 'colors' },
  { word: 'yellow', translation: 'amarillo', pronunciation: '/\u02C8jel.o\u028A/', example: 'Sunflowers are yellow.', category: 'colors' },
  { word: 'black', translation: 'negro', pronunciation: '/bl\u00E6k/', example: 'He drives a black car.', category: 'colors' },
  { word: 'white', translation: 'blanco', pronunciation: '/wa\u026At/', example: 'Snow is white.', category: 'colors' },

  // Daily Routines
  { word: 'morning', translation: 'ma\u00F1ana', pronunciation: '/\u02C8m\u0254\u02D0r.n\u026A\u014B/', example: 'I exercise every morning.', category: 'daily' },
  { word: 'breakfast', translation: 'desayuno', pronunciation: '/\u02C8brek.f\u0259st/', example: 'Breakfast is the most important meal.', category: 'daily' },
  { word: 'work', translation: 'trabajo', pronunciation: '/w\u025C\u02D0rk/', example: 'I go to work at 9 AM.', category: 'daily' },
  { word: 'sleep', translation: 'dormir', pronunciation: '/sli\u02D0p/', example: 'I need eight hours of sleep.', category: 'daily' },
  { word: 'shower', translation: 'ducha', pronunciation: '/\u02C8\u0283a\u028A.\u0259r/', example: 'I take a shower after exercise.', category: 'daily' },

  // Travel
  { word: 'airport', translation: 'aeropuerto', pronunciation: '/\u02C8e\u0259r.p\u0254\u02D0rt/', example: 'We arrived at the airport early.', category: 'travel' },
  { word: 'hotel', translation: 'hotel', pronunciation: '/ho\u028A\u02C8tel/', example: 'The hotel has a swimming pool.', category: 'travel' },
  { word: 'passport', translation: 'pasaporte', pronunciation: '/\u02C8p\u00E6s.p\u0254\u02D0rt/', example: 'Don\'t forget your passport.', category: 'travel' },
  { word: 'ticket', translation: 'boleto', pronunciation: '/\u02C8t\u026Ak.\u026At/', example: 'I booked a round-trip ticket.', category: 'travel' },
  { word: 'luggage', translation: 'equipaje', pronunciation: '/\u02C8l\u028C\u0261.\u026Ad\u0292/', example: 'My luggage was lost at the airport.', category: 'travel' },
  { word: 'map', translation: 'mapa', pronunciation: '/m\u00E6p/', example: 'Can you show me on the map?', category: 'travel' },

  // Body & Health
  { word: 'head', translation: 'cabeza', pronunciation: '/hed/', example: 'I have a headache.', category: 'health' },
  { word: 'hand', translation: 'mano', pronunciation: '/h\u00E6nd/', example: 'Wash your hands before eating.', category: 'health' },
  { word: 'doctor', translation: 'doctor', pronunciation: '/\u02C8d\u0252k.t\u0259r/', example: 'You should see a doctor.', category: 'health' },
  { word: 'medicine', translation: 'medicina', pronunciation: '/\u02C8med.\u026A.s\u0259n/', example: 'Take your medicine after meals.', category: 'health' },
  { word: 'hospital', translation: 'hospital', pronunciation: '/\u02C8h\u0252s.p\u026A.t\u0259l/', example: 'The hospital is nearby.', category: 'health' },

  // Weather
  { word: 'sunny', translation: 'soleado', pronunciation: '/\u02C8s\u028Cn.i/', example: 'It\'s a sunny day.', category: 'weather' },
  { word: 'rain', translation: 'lluvia', pronunciation: '/re\u026An/', example: 'The rain started suddenly.', category: 'weather' },
  { word: 'cold', translation: 'fr\u00EDo', pronunciation: '/ko\u028Ald/', example: 'It\'s very cold outside.', category: 'weather' },
  { word: 'wind', translation: 'viento', pronunciation: '/w\u026And/', example: 'The wind is strong today.', category: 'weather' },
  { word: 'snow', translation: 'nieve', pronunciation: '/sno\u028A/', example: 'Children love playing in the snow.', category: 'weather' },

  // Emotions
  { word: 'happy', translation: 'feliz', pronunciation: '/\u02C8h\u00E6p.i/', example: 'She looks very happy today.', category: 'emotions' },
  { word: 'sad', translation: 'triste', pronunciation: '/s\u00E6d/', example: 'The movie made me sad.', category: 'emotions' },
  { word: 'angry', translation: 'enojado', pronunciation: '/\u02C8\u00E6\u014B.\u0261ri/', example: 'Don\'t be angry with me.', category: 'emotions' },
  { word: 'tired', translation: 'cansado', pronunciation: '/ta\u026A\u0259rd/', example: 'I\'m tired after the long day.', category: 'emotions' },
  { word: 'excited', translation: 'emocionado', pronunciation: '/\u026Ak\u02C8sa\u026A.t\u026Ad/', example: 'The children are excited about the trip.', category: 'emotions' },

  // Transportation
  { word: 'car', translation: 'coche', pronunciation: '/k\u0251\u02D0r/', example: 'She drives a new car.', category: 'transport' },
  { word: 'bus', translation: 'autob\u00FAs', pronunciation: '/b\u028Cs/', example: 'The bus arrives at 8 AM.', category: 'transport' },
  { word: 'train', translation: 'tren', pronunciation: '/tre\u026An/', example: 'We took the train to Paris.', category: 'transport' },
  { word: 'bicycle', translation: 'bicicleta', pronunciation: '/\u02C8ba\u026A.s\u026A.k\u0259l/', example: 'He rides his bicycle to school.', category: 'transport' },

  // Home
  { word: 'kitchen', translation: 'cocina', pronunciation: '/\u02C8k\u026At\u0283.\u026An/', example: 'The kitchen smells wonderful.', category: 'home' },
  { word: 'bedroom', translation: 'dormitorio', pronunciation: '/\u02C8bed.ru\u02D0m/', example: 'My bedroom faces the garden.', category: 'home' },
  { word: 'window', translation: 'ventana', pronunciation: '/\u02C8w\u026An.do\u028A/', example: 'Open the window, please.', category: 'home' },
  { word: 'door', translation: 'puerta', pronunciation: '/d\u0254\u02D0r/', example: 'Please close the door.', category: 'home' },
  { word: 'table', translation: 'mesa', pronunciation: '/\u02C8te\u026A.b\u0259l/', example: 'The book is on the table.', category: 'home' },
  { word: 'chair', translation: 'silla', pronunciation: '/t\u0283e\u0259r/', example: 'Please take a chair.', category: 'home' },
];

// ---------------------------------------------------------------------------
// Grammar Exercises (20+)
// ---------------------------------------------------------------------------

export const grammarExercises = [
  {
    id: 'g1',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'She ___ to school every day.',
    blank: '___',
    options: ['go', 'goes', 'going', 'gone'],
    correct: 1,
    explanation: 'Third person singular uses "goes" in present simple.',
  },
  {
    id: 'g2',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'They ___ playing football yesterday.',
    blank: '___',
    options: ['was', 'were', 'are', 'is'],
    correct: 1,
    explanation: '"They" takes "were" in past continuous.',
  },
  {
    id: 'g3',
    type: 'multipleChoice',
    instruction: 'Choose the correct sentence.',
    question: 'Which sentence is grammatically correct?',
    options: [
      'He don\'t like pizza.',
      'He doesn\'t likes pizza.',
      'He doesn\'t like pizza.',
      'He not like pizza.',
    ],
    correct: 2,
    explanation: 'After "doesn\'t", use the base form of the verb.',
  },
  {
    id: 'g4',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'I have ___ seen that movie.',
    blank: '___',
    options: ['already', 'yet', 'since', 'for'],
    correct: 0,
    explanation: '"Already" is used in affirmative present perfect sentences.',
  },
  {
    id: 'g5',
    type: 'multipleChoice',
    instruction: 'Choose the correct answer.',
    question: 'What is the correct plural of "child"?',
    options: ['childs', 'childes', 'children', 'childrens'],
    correct: 2,
    explanation: '"Child" has an irregular plural: "children".',
  },
  {
    id: 'g6',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'This book is ___ than that one.',
    blank: '___',
    options: ['more interesting', 'most interesting', 'interestinger', 'interesting'],
    correct: 0,
    explanation: 'For long adjectives, use "more + adjective" for comparatives.',
  },
  {
    id: 'g7',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'If it ___ tomorrow, we will stay home.',
    blank: '___',
    options: ['rain', 'rains', 'rained', 'raining'],
    correct: 1,
    explanation: 'First conditional uses present simple in the if-clause.',
  },
  {
    id: 'g8',
    type: 'multipleChoice',
    instruction: 'Choose the correct answer.',
    question: 'Which word is an adverb?',
    options: ['quick', 'quickly', 'quickness', 'quicker'],
    correct: 1,
    explanation: '"Quickly" is the adverb form of "quick" (ending in -ly).',
  },
  {
    id: 'g9',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'She ___ been living here for five years.',
    blank: '___',
    options: ['have', 'has', 'had', 'is'],
    correct: 1,
    explanation: '"She" takes "has" in present perfect continuous.',
  },
  {
    id: 'g10',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'We must ___ our homework before class.',
    blank: '___',
    options: ['finish', 'to finish', 'finishing', 'finished'],
    correct: 0,
    explanation: 'After modal verbs (must, can, should), use the base form.',
  },
  {
    id: 'g11',
    type: 'multipleChoice',
    instruction: 'Choose the correct answer.',
    question: 'Which sentence uses the correct preposition?',
    options: [
      'I arrived to the airport.',
      'I arrived at the airport.',
      'I arrived in the airport.',
      'I arrived on the airport.',
    ],
    correct: 1,
    explanation: 'We "arrive at" a specific place like an airport or station.',
  },
  {
    id: 'g12',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'The cake was ___ by my grandmother.',
    blank: '___',
    options: ['make', 'made', 'making', 'makes'],
    correct: 1,
    explanation: 'Passive voice uses "was/were + past participle".',
  },
  {
    id: 'g13',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'I wish I ___ fly like a bird.',
    blank: '___',
    options: ['can', 'could', 'will', 'should'],
    correct: 1,
    explanation: '"I wish I could..." expresses an unreal desire in the present.',
  },
  {
    id: 'g14',
    type: 'multipleChoice',
    instruction: 'Choose the correct answer.',
    question: 'Which is the correct question form?',
    options: [
      'Where you are going?',
      'Where are you going?',
      'Where going you are?',
      'Where you going are?',
    ],
    correct: 1,
    explanation: 'In questions, the auxiliary verb comes before the subject.',
  },
  {
    id: 'g15',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: '___ you ever visited Japan?',
    blank: '___',
    options: ['Do', 'Did', 'Have', 'Are'],
    correct: 2,
    explanation: '"Have you ever..." uses present perfect for life experiences.',
  },
  {
    id: 'g16',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'There ___ a lot of people at the party.',
    blank: '___',
    options: ['was', 'were', 'is', 'has'],
    correct: 1,
    explanation: '"People" is plural, so we use "were".',
  },
  {
    id: 'g17',
    type: 'multipleChoice',
    instruction: 'Choose the correct answer.',
    question: 'Which sentence uses "their" correctly?',
    options: [
      'Their going to the park.',
      'They left their bags here.',
      'Their is a cat outside.',
      'I see their coming.',
    ],
    correct: 1,
    explanation: '"Their" is possessive (their bags). "They\'re" = they are, "there" = location.',
  },
  {
    id: 'g18',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'You should ___ more vegetables.',
    blank: '___',
    options: ['eat', 'to eat', 'eating', 'ate'],
    correct: 0,
    explanation: 'After "should", use the base form of the verb.',
  },
  {
    id: 'g19',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'Neither Tom ___ Jerry was at the meeting.',
    blank: '___',
    options: ['or', 'nor', 'and', 'but'],
    correct: 1,
    explanation: '"Neither...nor" is the correct correlative conjunction pair.',
  },
  {
    id: 'g20',
    type: 'multipleChoice',
    instruction: 'Choose the correct answer.',
    question: 'What is the gerund in: "Swimming is good exercise"?',
    options: ['is', 'good', 'Swimming', 'exercise'],
    correct: 2,
    explanation: '"Swimming" is a gerund (verb form used as a noun, ending in -ing).',
  },
  {
    id: 'g21',
    type: 'fillBlank',
    instruction: 'Fill in the blank with the correct word.',
    sentence: 'By next year, I ___ graduated from university.',
    blank: '___',
    options: ['will', 'will have', 'would', 'had'],
    correct: 1,
    explanation: '"Will have + past participle" forms the future perfect tense.',
  },
];

// ---------------------------------------------------------------------------
// Sentence Ordering Exercises (10+)
// ---------------------------------------------------------------------------

export const sentenceExercises = [
  {
    id: 's1',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['I', 'to', 'school', 'go', 'every', 'day'],
    correct: ['I', 'go', 'to', 'school', 'every', 'day'],
    translation: 'I go to school every day.',
  },
  {
    id: 's2',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['like', 'does', 'she', 'coffee', '?'],
    correct: ['does', 'she', 'like', 'coffee', '?'],
    translation: 'Does she like coffee?',
  },
  {
    id: 's3',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['the', 'is', 'book', 'on', 'table', 'the'],
    correct: ['the', 'book', 'is', 'on', 'the', 'table'],
    translation: 'The book is on the table.',
  },
  {
    id: 's4',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['playing', 'children', 'the', 'are', 'park', 'in', 'the'],
    correct: ['the', 'children', 'are', 'playing', 'in', 'the', 'park'],
    translation: 'The children are playing in the park.',
  },
  {
    id: 's5',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['yesterday', 'went', 'we', 'to', 'museum', 'the'],
    correct: ['we', 'went', 'to', 'the', 'museum', 'yesterday'],
    translation: 'We went to the museum yesterday.',
  },
  {
    id: 's6',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['can', 'you', 'me', 'help', '?'],
    correct: ['can', 'you', 'help', 'me', '?'],
    translation: 'Can you help me?',
  },
  {
    id: 's7',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['never', 'has', 'she', 'to', 'been', 'Paris'],
    correct: ['she', 'has', 'never', 'been', 'to', 'Paris'],
    translation: 'She has never been to Paris.',
  },
  {
    id: 's8',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['beautiful', 'what', 'a', 'day', '!'],
    correct: ['what', 'a', 'beautiful', 'day', '!'],
    translation: 'What a beautiful day!',
  },
  {
    id: 's9',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['movie', 'the', 'seen', 'already', 'I', 'have'],
    correct: ['I', 'have', 'already', 'seen', 'the', 'movie'],
    translation: 'I have already seen the movie.',
  },
  {
    id: 's10',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['raining', 'it', 'if', 'is', 'umbrella', 'take', 'an'],
    correct: ['if', 'it', 'is', 'raining', 'take', 'an', 'umbrella'],
    translation: 'If it is raining, take an umbrella.',
  },
  {
    id: 's11',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['would', 'like', 'I', 'water', 'of', 'glass', 'a'],
    correct: ['I', 'would', 'like', 'a', 'glass', 'of', 'water'],
    translation: 'I would like a glass of water.',
  },
  {
    id: 's12',
    type: 'sentenceOrder',
    instruction: 'Put the words in the correct order.',
    words: ['quickly', 'he', 'very', 'runs'],
    correct: ['he', 'runs', 'very', 'quickly'],
    translation: 'He runs very quickly.',
  },
];

// ---------------------------------------------------------------------------
// Listening Exercises (5+)
// ---------------------------------------------------------------------------

export const listeningExercises = [
  {
    id: 'l1',
    type: 'listening',
    instruction: 'Listen to the audio and choose what you hear.',
    transcript: 'Good morning! How are you today?',
    options: [
      'Good morning! How are you today?',
      'Good evening! How are you today?',
      'Good morning! Where are you today?',
      'Good morning! How old are you?',
    ],
    correct: 0,
    speed: 'slow',
  },
  {
    id: 'l2',
    type: 'listening',
    instruction: 'Listen to the audio and choose what you hear.',
    transcript: 'I would like to order a cup of coffee, please.',
    options: [
      'I would like to order a cup of tea, please.',
      'I would like to order a cup of coffee, please.',
      'I would like to buy a cup of coffee, please.',
      'I would love to order a cup of coffee, please.',
    ],
    correct: 1,
    speed: 'normal',
  },
  {
    id: 'l3',
    type: 'listening',
    instruction: 'Listen and fill in the missing word.',
    transcript: 'The weather is very ___ today.',
    answer: 'cold',
    hint: 'Temperature-related word',
    speed: 'normal',
  },
  {
    id: 'l4',
    type: 'listening',
    instruction: 'Listen to the dialogue and answer the question.',
    transcript: 'A: What time does the train leave? B: It leaves at 3 o\'clock.',
    question: 'What time does the train leave?',
    options: ['2 o\'clock', '3 o\'clock', '4 o\'clock', '5 o\'clock'],
    correct: 1,
    speed: 'normal',
  },
  {
    id: 'l5',
    type: 'listening',
    instruction: 'Listen and choose the correct response.',
    transcript: 'Excuse me, where is the nearest bank?',
    question: 'What is the best response?',
    options: [
      'It\'s two blocks down on the left.',
      'I like going to the bank.',
      'The bank opens at 9 AM.',
      'Yes, I have a bank account.',
    ],
    correct: 0,
    speed: 'normal',
  },
  {
    id: 'l6',
    type: 'listening',
    instruction: 'Listen to the numbers and choose the correct sequence.',
    transcript: 'fifteen, twenty-three, forty-one, sixty-seven',
    options: [
      '15, 23, 41, 67',
      '50, 23, 41, 67',
      '15, 32, 41, 67',
      '15, 23, 14, 76',
    ],
    correct: 0,
    speed: 'slow',
  },
  {
    id: 'l7',
    type: 'listening',
    instruction: 'Listen to the description and identify the place.',
    transcript: 'This is a place where you can borrow books, study quietly, and use computers. It is free for everyone.',
    question: 'What place is being described?',
    options: ['A school', 'A library', 'A bookstore', 'An office'],
    correct: 1,
    speed: 'normal',
  },
];

// ---------------------------------------------------------------------------
// Flashcard exercises (generated from vocabulary)
// ---------------------------------------------------------------------------

function generateFlashcards(items, count = 10) {
  const shuffled = [...items].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((item, index) => ({
    id: `fc_${index}`,
    type: 'flashcard',
    word: item.word,
    translation: item.translation,
    pronunciation: item.pronunciation,
    example: item.example,
    category: item.category,
  }));
}

/**
 * Generate multiple-choice vocabulary exercises from vocabulary items.
 */
function generateVocabMultipleChoice(items, count = 10) {
  const shuffled = [...items].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((item, index) => {
    // Pick 3 random wrong answers from the same category if possible
    const sameCategory = items.filter(
      (i) => i.category === item.category && i.word !== item.word
    );
    const others = sameCategory.length >= 3
      ? sameCategory
      : items.filter((i) => i.word !== item.word);
    const wrongAnswers = [...others]
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((i) => i.translation);

    // Insert correct answer at a random position
    const correctIndex = Math.floor(Math.random() * 4);
    const options = [...wrongAnswers];
    options.splice(correctIndex, 0, item.translation);

    return {
      id: `vmc_${index}`,
      type: 'multipleChoice',
      question: `What is the translation of "${item.word}"?`,
      options,
      correct: correctIndex,
      explanation: `"${item.word}" translates to "${item.translation}". Example: ${item.example}`,
    };
  });
}

// ---------------------------------------------------------------------------
// Exercise Selector
// ---------------------------------------------------------------------------

/**
 * Get a set of exercises matching a day plan's type and task list.
 *
 * @param {object} dayPlan - A day plan object from planGenerator
 * @param {string} dayPlan.type - The skill type for the day
 * @param {object[]} dayPlan.tasks - The tasks for the day
 * @returns {object[]} Array of exercises appropriate for the day
 */
export function getExercisesForDay(dayPlan) {
  const { type, tasks = [] } = dayPlan;
  const exercises = [];

  switch (type) {
    case 'vocabulary':
      exercises.push(...generateFlashcards(vocabularyItems, 5));
      exercises.push(...generateVocabMultipleChoice(vocabularyItems, 5));
      break;

    case 'grammar':
      // Pick a subset of grammar exercises
      exercises.push(
        ...[...grammarExercises]
          .sort(() => Math.random() - 0.5)
          .slice(0, Math.min(8, grammarExercises.length))
      );
      break;

    case 'reading':
      // Mix of sentence ordering and grammar for reading practice
      exercises.push(
        ...[...sentenceExercises]
          .sort(() => Math.random() - 0.5)
          .slice(0, 4)
      );
      exercises.push(
        ...[...grammarExercises]
          .filter((e) => e.type === 'multipleChoice')
          .sort(() => Math.random() - 0.5)
          .slice(0, 4)
      );
      break;

    case 'writing':
      // Sentence ordering is closest to writing practice
      exercises.push(
        ...[...sentenceExercises]
          .sort(() => Math.random() - 0.5)
          .slice(0, 6)
      );
      exercises.push(
        ...[...grammarExercises]
          .filter((e) => e.type === 'fillBlank')
          .sort(() => Math.random() - 0.5)
          .slice(0, 4)
      );
      break;

    case 'listening':
      exercises.push(
        ...[...listeningExercises]
          .sort(() => Math.random() - 0.5)
          .slice(0, Math.min(5, listeningExercises.length))
      );
      break;

    case 'speaking':
      // Flashcards for pronunciation + listening
      exercises.push(...generateFlashcards(vocabularyItems, 5));
      exercises.push(
        ...[...listeningExercises]
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
      );
      break;

    case 'review':
      // Mix of everything
      exercises.push(...generateFlashcards(vocabularyItems, 3));
      exercises.push(...generateVocabMultipleChoice(vocabularyItems, 2));
      exercises.push(
        ...[...grammarExercises]
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
      );
      exercises.push(
        ...[...sentenceExercises]
          .sort(() => Math.random() - 0.5)
          .slice(0, 2)
      );
      break;

    default:
      // Fallback: vocabulary exercises
      exercises.push(...generateFlashcards(vocabularyItems, 5));
      exercises.push(...generateVocabMultipleChoice(vocabularyItems, 5));
      break;
  }

  return exercises;
}
