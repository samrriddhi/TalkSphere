import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";
export default function Leaderboard() {
  const { user } = useAuth(),
    [rows, set] = useState(null),
    [error, fail] = useState("");
  useEffect(() => {
    api
      .request("/users/leaders")
      .then((r) => set(r.leaders))
      .catch((e) => fail(e.message));
  }, []);
  return (
    <div>
      <PageHeader
        eyebrow="LEADERBOARD"
        title="Top learners"
        description="The top 50 participating learners by lifetime XP."
      />
      <section className="panel">
        <Link className="text-link" to="/app/settings">
          {user.preferences?.ranked ? "Manage visibility" : "Join in Settings"}
        </Link>
        {error ||
          (!rows ? (
            " Loading…"
          ) : !rows.length ? (
            <p>Earn XP and opt in to take the first spot.</p>
          ) : (
            rows.map((p, i) => (
              <div className="activity-row" key={p.username}>
                <div>
                  <b>
                    #{i + 1} · @{p.username}
                    {user.username === p.username ? " (you)" : ""}
                  </b>
                  <span>Level {p.level}</span>
                </div>
                <strong>{p.xp} XP</strong>
              </div>
            ))
          ))}
      </section>
    </div>
  );
}
