const lines = [
  [
    "Bonjour, vous êtes combien ?",
    "Hola, ¿cuántos son?",
    "Hello, how many in your party?",
  ],
  [
    "Bonjour, une table pour deux.",
    "Hola, una mesa para dos.",
    "Hello, a table for two.",
  ],
  ["Voici votre table.", "Aquí tienen su mesa.", "Here is your table."],
  ["La carte, s’il vous plaît.", "La carta, por favor.", "The menu, please."],
  [
    "Que voulez-vous manger ?",
    "¿Qué desean comer?",
    "What would you like to eat?",
  ],
  ["Je voudrais une pizza.", "Quisiera una pizza.", "I’d like a pizza."],
  ["Et comme boisson ?", "¿Y para beber?", "And to drink?"],
  ["De l’eau, merci.", "Agua, gracias.", "Water, thank you."],
  ["Vous avez terminé ?", "¿Han terminado?", "Have you finished?"],
  [
    "Oui, l’addition, s’il vous plaît.",
    "Sí, la cuenta, por favor.",
    "Yes, the bill, please.",
  ],
  [
    "Merci et à bientôt !",
    "¡Gracias y hasta pronto!",
    "Thank you and see you soon!",
  ],
];
export function cafe(lang) {
  return lines.map((row) => ({
    text: row[Number(lang === "Spanish")],
    hint: row[2],
  }));
}
export function locale(lang) {
  return lang === "Spanish" ? "es-ES" : "fr-FR";
}
