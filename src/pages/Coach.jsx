import "../styles/coach.css";
import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";
import { useVoice } from "../useVoice";
import PageHeader from "../components/PageHeader";
import { Mic, Send, Volume2, RotateCcw } from "lucide-react";
const scenes = {
  cafe: [
    "Café",
    "Order a meal and ask about the ingredients.",
    "Je voudrais une pizza.",
    "Quisiera una pizza.",
  ],
  station: [
    "Train station",
    "Find a train and ask about the fare.",
    "Quand part le prochain train ?",
    "¿Cuándo sale el próximo tren?",
  ],
  hotel: [
    "Hotel",
    "Check in and find out when breakfast starts.",
    "J’ai une réservation.",
    "Tengo una reserva.",
  ],
  chat: [
    "Free talk",
    "Introduce yourself and discuss a hobby.",
    "J’aime la musique.",
    "Me gusta la música.",
  ],
};
export default function Coach() {
  const lang = useAuth().user.learningLanguage;
  const [scene, choose] = useState("cafe"),
    [turns, save] = useState([]),
    [draft, type] = useState(""),
    [busy, set] = useState(false),
    [error, fail] = useState("");
  const voice = useVoice(lang, (text) => type(text.slice(0, 400))),
    request = useRef(null),
    log = useRef(null);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [turns, busy]);
  function reset(key) {
    request.current?.abort();
    request.current = null;
    set(false);
    choose(key);
    save([]);
    fail("");
    type("");
    window.speechSynthesis?.cancel();
  }
  async function send(e) {
    e.preventDefault();
    const input = draft.trim();
    if (!input || busy || voice.listening) return;
    const controller = new AbortController();
    request.current = controller;
    const messages = turns.slice(-4).flatMap((t) => [
      { role: "user", content: t.input },
      { role: "assistant", content: t.reply },
    ]);
    messages.push({ role: "user", content: input });
    set(true);
    fail("");
    try {
      const data = await api.request("/coach", {
        method: "POST",
        body: JSON.stringify({ scene, language: lang, messages }),
        signal: controller.signal,
      });
      if (!controller.signal.aborted) {
        save([...turns, { input, ...data }]);
        type("");
      }
    } catch (e) {
      if (!controller.signal.aborted) fail(e.message);
    } finally {
      if (request.current === controller) set(false);
    }
  }
  return (
    <div>
      <PageHeader
        eyebrow={"LOCAL AI · " + lang.toUpperCase()}
        title="Conversation coach"
        description="Practice a real exchange. Your last four turns give the local model context. AI feedback can be wrong."
      />
      <div className="leader-tabs coach-tabs">
        {Object.entries(scenes).map(([key, [name]]) => (
          <button
            disabled={voice.listening}
            className={key === scene ? "active" : ""}
            key={key}
            onClick={() => {
              if (key !== scene) reset(key);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <section className="panel coach">
        <div className="panel-head">
          <h3>{scenes[scene][1]}</h3>
          <button
            disabled={voice.listening}
            className="text-link-button"
            onClick={() => reset(scene)}
          >
            <RotateCcw size={15} /> Reset
          </button>
        </div>
        <div className="turns" ref={log} role="log">
          {!turns.length && !busy && (
            <div>
              <p>Need a first line? Select this suggestion to edit it.</p>
              <button
                className="btn btn-ghost"
                onClick={() => type(scenes[scene][lang === "French" ? 2 : 3])}
              >
                {scenes[scene][lang === "French" ? 2 : 3]}
              </button>
            </div>
          )}
          {turns.map((t, i) => (
            <article key={i}>
              <p className="mine">{t.input}</p>
              <div className="reply">
                <button
                  className="listen-button"
                  disabled={voice.listening}
                  onClick={() => voice.play(t.reply, 0.88)}
                >
                  <Volume2 size={16} /> Listen
                </button>
                <p>{t.reply}</p>
                <details>
                  <summary>Translation and feedback</summary>
                  <p>{t.translation}</p>
                  <b>{t.tip}</b>
                </details>
              </div>
            </article>
          ))}
          {busy && (
            <>
              <p className="mine">{draft}</p>
              <p>Thinking… The first reply may take a minute.</p>
            </>
          )}
        </div>
        {(error || voice.error) && <p role="alert">{error || voice.error}</p>}
        <form onSubmit={send}>
          <button
            type="button"
            disabled={busy}
            aria-label="Voice input"
            className="btn btn-ghost"
            onClick={voice.start}
          >
            {voice.listening ? "Stop" : <Mic size={18} />}
          </button>
          <input
            aria-label="Message"
            value={draft}
            maxLength={400}
            disabled={busy || voice.listening}
            onChange={(e) => type(e.target.value)}
            placeholder={"Write in " + lang + "…"}
          />
          <button
            className="btn btn-primary"
            aria-label="Send"
            disabled={busy || voice.listening || !draft.trim()}
          >
            <Send size={17} />
          </button>
        </form>
        <small>
          Voice input may use your browser’s online recognition service. Send
          only what you want the coach to see.
        </small>
      </section>
    </div>
  );
}
