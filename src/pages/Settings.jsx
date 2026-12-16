import React, { useState } from "react";
import {
  Bell,
  Moon,
  ShieldCheck,
  SlidersHorizontal,
  Volume2,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";

export default function Settings({ notify }) {
  const { user, updateUser } = useAuth();
  const [prefs, setPrefs] = useState({
    ranked: false,
    reminders: true,
    hints: true,
    ...user?.preferences,
  });
  const [language, setLanguage] = useState(
    user.learningLanguage === "Spanish" ? "Spanish" : "French",
  );
  const [saving, setSaving] = useState(false);
  const save = async () => {
    setSaving(true);
    try {
      await updateUser({ preferences: prefs, learningLanguage: language });
      notify?.("Settings saved.");
    } catch (error) {
      notify?.(error.message, "error");
    } finally {
      setSaving(false);
    }
  };
  const toggle = (k) => setPrefs({ ...prefs, [k]: !prefs[k] });
  return (
    <div>
      <PageHeader
        eyebrow="SETTINGS"
        title="Tune your orbit."
        description="Control the experience without getting in the way of learning."
      />
      <div className="settings-grid">
        <section className="panel settings-section">
          <div className="settings-title">
            <SlidersHorizontal size={18} />
            <div>
              <h3>Learning preferences</h3>
              <p>Personalize your practice experience.</p>
            </div>
          </div>
          <SettingRow
            icon={<Bell size={17} />}
            title="Join the leaderboard"
            desc="Share your username, level and XP with other learners."
            on={prefs.ranked}
            onClick={() => toggle("ranked")}
          />
          <SettingRow
            icon={<Bell size={17} />}
            title="Daily practice reminders"
            desc="Show remaining XP on the dashboard."
            on={prefs.reminders}
            onClick={() => toggle("reminders")}
          />
          <SettingRow
            icon={<Volume2 size={17} />}
            title="Conversation hints"
            desc="Show English translations in the restaurant."
            on={prefs.hints}
            onClick={() => toggle("hints")}
          />
        </section>
        <section className="panel settings-section">
          <div className="settings-title">
            <SlidersHorizontal size={18} />
            <h3>Practice language</h3>
          </div>
          <div className="leader-tabs">
            {["French", "Spanish"].map((l) => (
              <button
                key={l}
                className={language === l ? "active" : ""}
                onClick={() => setLanguage(l)}
              >
                {l}
              </button>
            ))}
          </div>
          <p>Switch courses without losing your saved words.</p>
        </section>
      </div>
      <button className="btn btn-primary" disabled={saving} onClick={save}>
        Save preferences
      </button>
    </div>
  );
}

function SettingRow({ icon, title, desc, on, onClick }) {
  return (
    <div className="setting-row">
      <div className="setting-icon">{icon}</div>
      <div>
        <b>{title}</b>
        <span>{desc}</span>
      </div>
      <button
        role="switch"
        aria-label={title}
        aria-checked={on}
        className={`toggle ${on ? "on" : ""}`}
        onClick={onClick}
      >
        <i />
      </button>
    </div>
  );
}
