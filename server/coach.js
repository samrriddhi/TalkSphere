const express = require("express");
const { rateLimit } = require("express-rate-limit");
const router = express.Router();
const roles = {
  cafe: "a waiter taking a dinner order",
  station: "a railway clerk selling a ticket",
  hotel: "a receptionist checking a guest in",
  chat: "a friendly conversation partner discussing hobbies",
};
const model = process.env.OLLAMA_MODEL || "qwen3:1.7b";
const url = "http://127.0.0.1:11434/api/chat";
const format = {
  type: "object",
  properties: {
    reply: { type: "string" },
    translation: { type: "string" },
    tip: { type: "string" },
  },
  required: ["reply", "translation", "tip"],
};
router.post(
  "/",
  require("./middleware/authMiddleware"),
  rateLimit({
    windowMs: 60000,
    limit: 12,
    keyGenerator: (req) => String(req.user),
    message: { message: "Take a short break before sending more messages." },
  }),
  async (req, res) => {
    const { language, scene, messages } = req.body || {};
    if (
      !["Spanish", "French"].includes(language) ||
      !Object.hasOwn(roles, scene) ||
      !Array.isArray(messages) ||
      !messages.length ||
      messages.length > 9 ||
      messages.length % 2 === 0 ||
      messages.some(
        (m, i) =>
          m?.role !== (i % 2 ? "assistant" : "user") ||
          typeof m.content !== "string" ||
          !m.content.trim() ||
          m.content.length > 600,
      )
    )
      return res
        .status(400)
        .json({ message: "Check your conversation and message length." });
    const controller = new AbortController();
    res.on("close", () => controller.abort());
    try {
      const system =
        "You are " +
        roles[scene] +
        ". Speak only " +
        language +
        " in reply. Respond to the learner naturally in one brief sentence and ask a simple follow-up question in " +
        language +
        ". translation is the exact English translation of your reply. tip is one short English correction or useful phrase for the learner. Return JSON.";
      const example =
        language === "French"
          ? ["Bonjour !", "Bonjour ! Que désirez-vous ?"]
          : ["¡Hola!", "¡Hola! ¿Qué desea?"];
      const r = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          stream: false,
          think: false,
          format,
          options: { temperature: 0.3, num_predict: 256, num_ctx: 4096 },
          messages: [
            { role: "system", content: system },
            { role: "user", content: example[0] },
            {
              role: "assistant",
              content: JSON.stringify({
                reply: example[1],
                translation: "Hello! What would you like?",
                tip: "A polite greeting is a great start. Now ask for something.",
              }),
            },
            ...messages.map(({ role, content }) => ({ role, content })),
          ],
        }),
        signal: AbortSignal.any([
          controller.signal,
          AbortSignal.timeout(90000),
        ]),
      });
      if (!r.ok) throw Error("Model unavailable");
      const output = JSON.parse((await r.json()).message.content);
      if (
        !format.required.every(
          (k) =>
            typeof output[k] === "string" &&
            output[k].trim() &&
            output[k].length <= 600,
        )
      )
        throw Error("Incomplete model response");
      res.json({
        reply: output.reply,
        translation: output.translation,
        tip: output.tip,
      });
    } catch (err) {
      if (!res.destroyed)
        res
          .status(503)
          .json({
            message:
              "The local coach could not reply. Check Ollama and " +
              model +
              ", then retry.",
          });
    }
  },
);
module.exports = router;
