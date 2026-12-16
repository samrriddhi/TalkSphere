import React, { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Brain, Trophy, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import ProgressBar from "../components/ProgressBar";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null),
    [lessons, setLessons] = useState([]),
    [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    Promise.all([api.getProgress(), api.getLessons()])
      .then(([p, l]) => {
        if (active) {
          setData(p);
          setLessons(l.lessons || []);
        }
      })
      .catch((e) => {
        if (active) setError(e.message);
      });
    return () => {
      active = false;
    };
  }, []);
  const stats = data?.stats;
  const completed = new Set(
    (data?.progress || []).filter((p) => p.completed).map((p) => p.lesson?._id),
  );
  const next = lessons.find(
    (l) => l.language === user?.learningLanguage && !completed.has(l._id),
  );
  return (
    <div>
      <PageHeader
        eyebrow="YOUR ORBIT"
        title={
          "Welcome back, " + (user?.name?.split(" ")[0] || "learner") + "."
        }
        description="Build confidence through everyday conversations."
      />
      {error && (
        <div role="alert" className="panel">
          {error}
        </div>
      )}
      {!data && !error && <p>Loading learning statistics...</p>}
      {stats && (
        <div className="panel-head">
          <b>{stats.streak} day streak</b>
          {user.preferences?.reminders !== false && (
            <span>
              {stats.xpToday >= 50
                ? "Daily goal reached!"
                : 50 - stats.xpToday + " XP to today’s goal"}
            </span>
          )}
        </div>
      )}
      <div className="hero-dashboard">
        <div className="continue-card">
          <span className="chip cyan">CONTINUE LEARNING</span>
          <h2>
            {next?.title ||
              (data ? "Explore the lesson library" : "Loading lessons...")}
          </h2>
          <p>{next?.description}</p>
          <Link
            className="btn btn-primary"
            to={next ? "/app/lessons/" + next._id : "/app/lessons"}
          >
            Start learning <ArrowRight size={16} />
          </Link>
        </div>
        <div className="goal-card">
          <h3>Today's goal (UTC)</h3>
          <div
            className="goal-ring"
            style={{
              background:
                "conic-gradient(var(--cyan) " +
                Math.min(100, (stats?.xpToday || 0) * 2) +
                "%,#172535 0)",
            }}
          >
            <div>
              <strong>{stats?.xpToday ?? "—"}</strong>
              <span>/ 50 XP</span>
            </div>
          </div>
          <ProgressBar
            value={Math.min(100, (stats?.xpToday || 0) * 2)}
            label="Daily XP"
          />
          <Link to="/app/quizzes" className="text-link">
            Take a quiz
          </Link>
        </div>
      </div>
      <div className="stats-grid">
        <StatCard
          icon={<Zap size={18} />}
          label="Total XP"
          value={user?.xp ?? 0}
        />
        <StatCard
          icon={<Trophy size={18} />}
          label="Level"
          value={user?.level ?? 1}
        />
        <StatCard
          icon={<BookOpen size={18} />}
          label="Lessons completed"
          value={stats?.lessonsCompleted ?? "—"}
        />
        <StatCard
          icon={<Brain size={18} />}
          label="Known words"
          value={user?.knownWords?.length ?? 0}
        />
        <StatCard
          icon={<Trophy size={18} />}
          label="Quizzes completed"
          value={stats?.quizzesCompleted ?? "—"}
        />
        <StatCard
          icon={<Brain size={18} />}
          label="Quiz accuracy"
          value={stats?.quizAccuracy == null ? "—" : stats.quizAccuracy + "%"}
        />
      </div>
      <section className="panel">
        <div className="panel-head">
          <h3>Recent activity</h3>
          <Link to="/app/progress">View progress</Link>
        </div>
        {data?.activity?.length ? (
          data.activity.slice(0, 6).map((a, i) => (
            <div className="activity-row" key={i}>
              <div>
                <b>{a.title}</b>
                <span>{new Date(a.date).toLocaleString()}</span>
              </div>
              <strong>+{a.xp} XP</strong>
            </div>
          ))
        ) : (
          <p>
            {data
              ? "Complete a lesson or quiz to see activity here."
              : "No activity loaded yet."}
          </p>
        )}
      </section>
    </div>
  );
}
