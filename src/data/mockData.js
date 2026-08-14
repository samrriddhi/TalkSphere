export const languages = [
  { name: "English", code: "EN", native: "English" },
  { name: "Hindi", code: "HI", native: "हिन्दी" },
  { name: "Spanish", code: "ES", native: "Español" },
  { name: "French", code: "FR", native: "Français" },
  { name: "German", code: "DE", native: "Deutsch" },
  { name: "Japanese", code: "JA", native: "日本語" }
];

export const lessons = [
  { id: 1, title: "Greetings & Introductions", level: "Beginner", duration: "12 min", xp: 40, progress: 100, description: "Learn how to greet people, introduce yourself, and start a conversation.", icon: "01" },
  { id: 2, title: "At the Restaurant", level: "Beginner", duration: "18 min", xp: 50, progress: 65, description: "Order food, ask for the menu and handle common restaurant conversations.", icon: "02" },
  { id: 3, title: "Getting Around", level: "Elementary", duration: "16 min", xp: 45, progress: 25, description: "Ask for directions and understand useful travel phrases.", icon: "03" },
  { id: 4, title: "Shopping & Prices", level: "Elementary", duration: "20 min", xp: 55, progress: 0, description: "Practice buying items, comparing prices and asking for sizes.", icon: "04" },
  { id: 5, title: "Social Conversations", level: "Intermediate", duration: "24 min", xp: 70, progress: 0, description: "Build confidence with natural everyday conversations.", icon: "05" },
  { id: 6, title: "Travel Problems", level: "Intermediate", duration: "22 min", xp: 65, progress: 0, description: "Handle delays, lost items and other real-world travel problems.", icon: "06" }
];

export const vocabulary = [
  ["Bonjour", "Hello", "bohn-zhoor", "Greeting", "Beginner"],
  ["Merci", "Thank you", "mehr-see", "Essential", "Beginner"],
  ["Restaurant", "Restaurant", "res-toh-rahn", "Food", "Beginner"],
  ["Menu", "Menu", "meh-noo", "Food", "Beginner"],
  ["Eau", "Water", "oh", "Food", "Beginner"],
  ["Aujourd'hui", "Today", "oh-zhoor-dwee", "Time", "Elementary"],
  ["Voyage", "Travel", "vwa-yazh", "Travel", "Elementary"],
  ["Billet", "Ticket", "bee-yeh", "Travel", "Elementary"],
  ["Cher", "Expensive", "shehr", "Shopping", "Elementary"],
  ["Gauche", "Left", "gosh", "Directions", "Elementary"],
  ["Droite", "Right", "drwaht", "Directions", "Elementary"],
  ["Ami", "Friend", "ah-mee", "People", "Beginner"]
].map(([word, translation, pronunciation, category, difficulty], i) => ({
  id: i + 1, word, translation, pronunciation, category, difficulty
}));

export const quizQuestions = [
  { id: 1, question: 'What does "Bonjour" mean?', options: ["Hello", "Goodbye", "Please", "Sorry"], answer: 0 },
  { id: 2, question: 'What does "Merci" mean?', options: ["Welcome", "Thank you", "Good morning", "Excuse me"], answer: 1 },
  { id: 3, question: 'Choose the French word for "water".', options: ["Pain", "Eau", "Lait", "Vin"], answer: 1 },
  { id: 4, question: 'Complete: "Je ___ Alex."', options: ["suis", "es", "est", "sommes"], answer: 0 }
];

export const leaderboard = [
  { rank: 1, name: "Sofia Chen", username: "sofia", xp: 2840, level: 12, streak: 31 },
  { rank: 2, name: "Daniel Lee", username: "daniel", xp: 2310, level: 10, streak: 18 },
  { rank: 3, name: "Maya Singh", username: "maya", xp: 1940, level: 9, streak: 24 },
  { rank: 4, name: "Alex Morgan", username: "alex", xp: 740, level: 4, streak: 7 },
  { rank: 5, name: "Noah Kim", username: "noah", xp: 680, level: 4, streak: 9 }
];

export const activity = [
  { title: "Restaurant lesson completed", meta: "12 minutes ago", xp: "+50 XP", type: "lesson" },
  { title: "Vocabulary review", meta: "Yesterday", xp: "+20 XP", type: "vocab" },
  { title: "Quiz: Greetings", meta: "Yesterday", xp: "+30 XP", type: "quiz" },
  { title: "VR Restaurant session", meta: "2 days ago", xp: "+50 XP", type: "vr" }
];

export const badges = [
  { name: "First Lesson", icon: "✦", unlocked: true },
  { name: "Vocabulary Starter", icon: "Aa", unlocked: true },
  { name: "100 Words", icon: "100", unlocked: true },
  { name: "Quiz Master", icon: "✓", unlocked: true },
  { name: "7 Day Streak", icon: "7", unlocked: true },
  { name: "VR Explorer", icon: "◈", unlocked: true },
  { name: "Conversation Starter", icon: "◌", unlocked: false },
  { name: "Polyglot", icon: "◎", unlocked: false }
];

export const vrDialogue = [
  {
    npc: "Hello! Welcome to our restaurant.",
    options: [
      { label: "Hello.", next: 1 },
      { label: "Goodbye.", next: 1 },
      { label: "Where is the bathroom?", next: 1 }
    ]
  },
  {
    npc: "Great! What would you like to order?",
    options: [
      { label: "I would like a coffee.", next: 2 },
      { label: "I would like pizza.", next: 2 },
      { label: "Can I see the menu?", next: 2 }
    ]
  },
  {
    npc: "Of course. Here is the menu. Anything else?",
    options: [
      { label: "That's all, thank you.", next: 3 },
      { label: "How much is it?", next: 3 }
    ]
  },
  {
    npc: "Perfect. Your conversation is complete. Well done!",
    options: []
  }
];