const courses = require("../../src/data/courses.json");
module.exports = ["French", "Spanish"].flatMap((language, i) =>
  courses.map(([category, level, ...rows]) => ({
    title: language + " · " + category,
    language,
    level,
    category,
    description:
      "Practice four " +
      language +
      " expressions for " +
      category.toLowerCase() +
      ".",
    content: category,
    vocabulary: rows.map((row) => ({ word: row[i + 1], meaning: row[0] })),
  })),
);
