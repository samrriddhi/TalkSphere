import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Brain,
  Headphones,
  Mic2,
  Sparkles,
  Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { api } from "../services/api";

import { useAuth } from "../context/AuthContext";
export default function Learn() {
  const { user } = useAuth();
  const [lessons, setLessons] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    api
      .getLessons()
      .then((d) => setLessons(d.lessons || []))
      .catch((e) => setError(e.message));
  }, []);
  return (
    <div>
      <PageHeader
        eyebrow="LEARN"
        title="Choose your practice."
        description="A focused path from first words to confident conversations."
      />
      <div className="learn-grid">
        <Link className="learn-tile large" to="/app/lessons">
          <div className="tile-icon">
            <Sparkles size={23} />
          </div>
          <span>LESSONS</span>
          <h2>Build the foundation.</h2>
          <p>Structured lessons that teach useful language in context.</p>
          <ArrowRight size={18} />
        </Link>
        <Link className="learn-tile" to="/app/vocabulary">
          <div className="tile-icon">
            <Brain size={21} />
          </div>
          <span>VOCABULARY</span>
          <h3>Words that stick.</h3>
          <p>Review high-value words with context and repetition.</p>
        </Link>
        <Link className="learn-tile" to="/app/pronunciation">
          <div className="tile-icon">
            <Mic2 size={21} />
          </div>
          <span>SPEAK</span>
          <h3>Train your voice.</h3>
          <p>Practice pronunciation with your browser microphone.</p>
        </Link>
        <Link className="learn-tile" to="/app/quizzes">
          <div className="tile-icon">
            <Trophy size={21} />
          </div>
          <span>QUIZZES</span>
          <h3>Test yourself.</h3>
          <p>Multiple-choice, translation and fill-in practice.</p>
        </Link>
        <Link className="learn-tile wide" to="/app/vr">
          <div className="tile-icon">
            <Headphones size={21} />
          </div>
          <span>IMMERSION</span>
          <h3>Enter the restaurant.</h3>
          <p>
            Choose your replies and listen to the waiter in Paris or Madrid.
          </p>
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className="section-head-inline">
        <h2>Recommended for you</h2>
        <Link className="text-link" to="/app/lessons">
          See all <ArrowRight size={14} />
        </Link>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className="lesson-grid">
        {lessons
          .filter((l) => l.language === user.learningLanguage)
          .slice(0, 3)
          .map((l) => (
            <Link
              to={`/app/lessons/${l._id}`}
              className="lesson-card"
              key={l._id}
            >
              <div className="lesson-thumb">📚</div>
              <div className="chip">{l.level}</div>
              <h3>{l.title}</h3>
              <p>{l.description}</p>
              <div className="lesson-meta">
                <span>{l.language}</span>
                <b>+50 XP</b>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
}
