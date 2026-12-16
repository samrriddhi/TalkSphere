import { useVoice } from "../useVoice";
import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCw, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import { deck } from "../data/mockData";

export default function Flashcards({ notify }) {
  const [flipped, setFlipped] = useState(false);
  const { user, updateUser } = useAuth();
  const voice = useVoice(user.learningLanguage);
  const vocabulary = deck(user.learningLanguage);
  const [saving, setSaving] = useState(false);
  const [queue, setQueue] = useState(() =>
    vocabulary.filter((v) => !user.knownWords?.includes(v.id)),
  );
  const card = queue[0];
  if (!card)
    return (
      <section className="panel">
        <h2>Deck complete!</h2>
        <p>All {vocabulary.length} words are marked known.</p>
        <button
          className="btn btn-primary"
          onClick={() => {
            setQueue(vocabulary);
          }}
        >
          Review all
        </button>
      </section>
    );
  const next = async (known) => {
    if (saving) return;
    setSaving(true);
    try {
      const words = user?.knownWords || [];
      await updateUser({
        knownWords: known
          ? [...new Set([...words, card.id])]
          : words.filter((id) => id !== card.id),
      });
    } catch (error) {
      notify?.(error.message, "error");
      return;
    } finally {
      setSaving(false);
    }
    notify?.(known ? "Marked as known." : "We'll review this one again.");
    setFlipped(false);
    setQueue(known ? queue.slice(1) : [...queue.slice(1), card]);
  };
  return (
    <div>
      <PageHeader
        eyebrow="FLASHCARDS"
        title="One word at a time."
        description="Flip, recall and keep moving. Repetition turns recognition into confidence."
      />
      <div className="flashcard-layout">
        <div
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (["Enter", " "].includes(e.key)) {
              e.preventDefault();
              setFlipped(!flipped);
            }
          }}
          className={`flashcard ${flipped ? "flipped" : ""}`}
          onClick={() => setFlipped(!flipped)}
        >
          <div className="flashcard-face front">
            <span>{user.learningLanguage.toUpperCase()}</span>
            <h2>{card.word}</h2>
            <p>Click to reveal</p>
          </div>
          <div className="flashcard-face back">
            <span>ENGLISH</span>
            <h2>{card.translation}</h2>
            <p>
              {card.pronunciation === "Use audio"
                ? card.category
                : card.pronunciation}
            </p>
          </div>
        </div>
        <button
          className="listen-button"
          onClick={() => voice.play(card.word, 0.85)}
        >
          Listen to card
        </button>
        {voice.error && <p role="alert">{voice.error}</p>}
        <div className="flash-controls">
          <span>{queue.length} left</span>
          <div>
            <button
              aria-label="Practice again"
              className="round-action bad"
              disabled={saving}
              onClick={() => next(false)}
            >
              <X size={19} />
            </button>
            <button
              aria-label="Flip"
              className="round-action neutral"
              onClick={() => setFlipped(!flipped)}
            >
              <RotateCw size={18} />
            </button>
            <button
              aria-label="Mark known"
              className="round-action good"
              disabled={saving}
              onClick={() => next(true)}
            >
              <Check size={19} />
            </button>
          </div>
          <div className="flash-progress">
            <div
              style={{
                width: `${(1 - queue.length / vocabulary.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>
      <div className="flash-tip">
        <ArrowLeft size={15} /> Don't rush. Try to recall the meaning before
        flipping.
      </div>
    </div>
  );
}
