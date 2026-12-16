import React, { useEffect, useState } from "react";
import { ArrowRight, Clock3, Search } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { api } from "../services/api";

export default function Lessons() {
  const [level, setLevel] = useState("All");
  const [query, setQuery] = useState(
    new URLSearchParams(location.search).get("q") || "",
  );

  const [completed, setCompleted] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [course, courseChange] = useState("Both");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const [data, history] = await Promise.all([
          api.getLessons(),
          api.getProgress(),
        ]);
        setCompleted(
          history.progress.filter((p) => p.completed).map((p) => p.lesson?._id),
        );
        setLessons(data.lessons);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, []);

  const filtered = lessons.filter(
    (lesson) =>
      (course === "Both" || lesson.language === course) &&
      (level === "All" || lesson.level === level) &&
      [lesson.title, lesson.description, lesson.language]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );

  return (
    <div>
      <PageHeader
        eyebrow="LESSON LIBRARY"
        title="Learn in context."
        description="Short, practical lessons designed around real conversations."
      />

      <div className="leader-tabs">
        {["Both", "French", "Spanish"].map((c) => (
          <button
            key={c}
            className={c === course ? "active" : ""}
            onClick={() => courseChange(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="toolbar">
        <div className="search-box large">
          <Search size={16} />

          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lessons..."
          />
        </div>

        <div className="filter-tabs">
          {["All", "Beginner", "Intermediate", "Advanced"].map((item) => (
            <button
              key={item}
              onClick={() => setLevel(item)}
              className={level === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {loading && <div className="empty-state">Loading lessons...</div>}

      {error && (
        <div className="empty-state">Failed to load lessons: {error}</div>
      )}

      {!loading && !error && filtered.length === 0 && (
        <div className="empty-state">No lessons found.</div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="lesson-grid full">
          {filtered.map((lesson) => (
            <Link
              to={`/app/lessons/${lesson._id}`}
              className="lesson-card detailed"
              key={lesson._id}
            >
              <div className="lesson-thumb">📚</div>

              <div className="chip">{lesson.level}</div>

              <h3>{lesson.title}</h3>

              <p>{lesson.description}</p>

              <div className="lesson-progress">
                <div
                  style={{
                    width: completed.includes(lesson._id) ? "100%" : "0%",
                  }}
                />
              </div>

              <div className="lesson-meta">
                <span>
                  <Clock3 size={14} />
                  {lesson.category}
                </span>

                <b>
                  {completed.includes(lesson._id) ? "Review" : "Start"}
                  <ArrowRight size={14} />
                </b>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
