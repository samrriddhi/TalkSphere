export const languages = [
  { name: "English", code: "EN", native: "English" },
  { name: "Hindi", code: "HI", native: "हिन्दी" },
  { name: "Spanish", code: "ES", native: "Español" },
  { name: "French", code: "FR", native: "Français" },
  { name: "German", code: "DE", native: "Deutsch" },
  { name: "Japanese", code: "JA", native: "日本語" },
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
  ["Ami", "Friend", "ah-mee", "People", "Beginner"],
].map(([word, translation, pronunciation, category, difficulty], i) => ({
  id: i + 1,
  word,
  translation,
  pronunciation,
  category,
  difficulty,
}));

const spanish = [
  "Hola|oh-lah",
  "Gracias|grah-syahs",
  "Restaurante|res-tow-rahn-teh",
  "Menú|meh-noo",
  "Agua|ah-gwah",
  "Hoy|oy",
  "Viaje|byah-heh",
  "Billete|bee-yeh-teh",
  "Caro|kah-roh",
  "Izquierda|ees-kyehr-dah",
  "Derecha|deh-reh-chah",
  "Amigo|ah-mee-goh",
].map((pair, i) => {
  const [word, pronunciation] = pair.split("|");
  return { ...vocabulary[i], word, pronunciation, id: 101 + i };
});
import courses from "./courses.json" with { type: "json" };
export function phrases(lang) {
  const es = lang === "Spanish";
  return courses.flatMap(([category, difficulty, ...rows], i) =>
    rows.map((row, j) => ({
      category,
      difficulty,
      id: (es ? 2000 : 1000) + 10 * i + j,
      word: row[es ? 2 : 1],
      translation: row[0],
      pronunciation: "Use audio",
    })),
  );
}
vocabulary.push(...phrases("French"));
spanish.push(...phrases("Spanish"));
export function deck(lang) {
  return lang === "Spanish" ? spanish : vocabulary;
}
