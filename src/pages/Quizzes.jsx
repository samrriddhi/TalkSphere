import React, { useEffect, useState } from "react";
import { ArrowRight, Check, RotateCcw, Trophy } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import { api } from "../services/api";

export default function Quizzes({ notify }) {
  const { user, refreshUser } = useAuth();
  const [quizzes, setQuizzes] = useState([]);
  const [course, courseChange] = useState("Both");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [started, setStarted] = useState(false);
  const [quiz, setQuiz] = useState(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [result, setResult] = useState(null);

  // Load quizzes from backend
  useEffect(() => {
    const loadQuizzes = async () => {
      try {
        setLoading(true);

        const data = await api.getQuizzes();

        const list = Array.isArray(data) ? data : data.quizzes || [];

        setQuizzes(
          list.sort(
            (a, b) =>
              Number(b.language === user.learningLanguage) -
              Number(a.language === user.learningLanguage),
          ),
        );
      } catch (err) {
        console.error("Failed to load quizzes:", err);
        setError(err.message || "Failed to load quizzes.");
      } finally {
        setLoading(false);
      }
    };

    loadQuizzes();
  }, []);

  const startQuiz = async (quizId) => {
    try {
      const data = await api.getQuizById(quizId);

      const selectedQuiz = data.quiz || data;

      setQuiz(selectedQuiz);
      setIndex(0);
      setAnswers([]);
      setSelected(null);
      setResult(null);
      setStarted(true);
    } catch (err) {
      console.error("Failed to load quiz:", err);
      notify?.(err.message || "Could not start quiz.", "error");
    }
  };

  const choose = (answerIndex) => {
    setSelected(answerIndex);
  };

  const submit = async () => {
    if (selected === null || !quiz || submitting) return;

    const newAnswers = [...answers, selected];

    setAnswers(newAnswers);
    setSelected(null);

    if (index < quiz.questions.length - 1) {
      setIndex(index + 1);
      return;
    }

    // Quiz finished
    setSubmitting(true);
    try {
      const response = await api.submitQuiz(
        quiz._id || quiz.id,
        newAnswers.map((choice, i) => ({
          questionId: quiz.questions[i]._id,
          answer: quiz.questions[i].options[choice],
        })),
      );

      setResult({ ...response.result, total: response.result.totalQuestions });

      notify?.("Quiz result saved successfully.");
      refreshUser().catch(() => {});
    } catch (err) {
      console.error("Failed to submit quiz:", err);

      setAnswers(answers);
      setSelected(selected);
      notify?.("Could not save quiz. Please retry.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const resetQuiz = () => {
    setStarted(false);
    setQuiz(null);
    setIndex(0);
    setAnswers([]);
    setSelected(null);
    setResult(null);
  };

  // Loading
  if (loading) {
    return (
      <div>
        <PageHeader
          eyebrow="QUIZZES"
          title="Test what you know."
          description="Short challenges that turn learning into active recall."
        />

        <div className="panel">
          <p>Loading quizzes...</p>
        </div>
      </div>
    );
  }

  // Backend error
  if (error) {
    return (
      <div>
        <PageHeader
          eyebrow="QUIZZES"
          title="Test what you know."
          description="Short challenges that turn learning into active recall."
        />

        <div className="panel">
          <h2>Unable to load quizzes</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // Quiz result
  if (result && quiz) {
    const score = result.score ?? result.correct ?? 0;

    const total = result.total ?? quiz.questions.length;

    return (
      <div className="result-screen panel">
        <div className="result-icon">
          <Trophy size={30} />
        </div>

        <div className="eyebrow">QUIZ COMPLETE</div>

        <h1>
          {score}/{total}
        </h1>

        <h2>
          {score >= total * 0.75 ? "Excellent work." : "Keep practicing."}
        </h2>

        <p>You answered {score} questions correctly.</p>

        {result.corrections?.map((item, i) => (
          <div className="activity-row" key={i}>
            <div>
              <b>{item.question}</b>
              <span>You chose {item.answer}</span>
            </div>
            <strong>{item.expected}</strong>
          </div>
        ))}
        {result.xpEarned !== undefined && <p>XP earned: +{result.xpEarned}</p>}

        <button className="btn btn-primary" onClick={resetQuiz}>
          <RotateCcw size={15} />
          <span>Back to quizzes</span>
        </button>
      </div>
    );
  }

  // Quiz questions
  if (started && quiz) {
    const question = quiz.questions[index];

    return (
      <div>
        <div className="quiz-top">
          <div>
            <div className="eyebrow">
              QUESTION {index + 1} / {quiz.questions.length}
            </div>

            <h1>{quiz.title}</h1>
          </div>

          {quiz.xp && <span>+{quiz.xp} XP</span>}
        </div>

        <div className="quiz-progress">
          <div
            style={{
              width: `${(index / quiz.questions.length) * 100}%`,
            }}
          />
        </div>

        <div className="question-card panel">
          <h2>{question.question}</h2>

          <div className="option-list">
            {question.options.map((option, i) => (
              <button
                key={i}
                onClick={() => choose(i)}
                className={selected === i ? "selected" : ""}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + i)}
                </span>

                {option}

                {selected === i && <Check size={17} />}
              </button>
            ))}
          </div>

          <button
            className="btn btn-primary"
            disabled={selected === null || submitting}
            onClick={submit}
          >
            <span>
              {index === quiz.questions.length - 1
                ? "Finish quiz"
                : "Check answer"}
            </span>

            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    );
  }

  // Quiz library
  return (
    <div>
      <PageHeader
        eyebrow="QUIZZES"
        title="Test what you know."
        description="Short challenges that turn learning into active recall."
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
      <div className="quiz-types">
        {quizzes
          .filter((item) => course === "Both" || item.language === course)
          .map((item) => (
            <div className="quiz-type active" key={item._id || item.id}>
              <div className="feature-icon">
                <Trophy size={20} />
              </div>

              <span>{item.level || "QUIZ"}</span>

              <h2>{item.title}</h2>

              <p>
                {item.description ||
                  "Test your language skills with this quiz."}
              </p>

              <div className="quiz-meta">
                {item.questions?.length || 0} questions
                {item.duration ? ` · ~${item.duration} min` : ""}
                {item.xp ? ` · +${item.xp} XP` : ""}
              </div>

              <button
                className="btn btn-primary"
                onClick={() => startQuiz(item._id || item.id)}
              >
                <span>Start quiz</span>
                <ArrowRight size={15} />
              </button>
            </div>
          ))}
      </div>

      {quizzes.length === 0 && (
        <div className="panel">
          <h2>No quizzes available</h2>
          <p>No quizzes have been added to the database yet.</p>
        </div>
      )}
    </div>
  );
}
