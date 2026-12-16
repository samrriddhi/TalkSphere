import React, { useState } from "react";
import { Camera, Check, Edit3, Mail, MapPin } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";

export default function Profile({ notify }) {
  const { user, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const save = async () => {
    try {
      await updateUser({ name });
      setEditing(false);
      notify?.("Profile updated.");
    } catch (error) {
      notify?.(error.message, "error");
    }
  };
  return (
    <div>
      <PageHeader
        eyebrow="PROFILE"
        title="Your speaker profile."
        description="Keep your learning identity and goals up to date."
      />
      <div className="profile-layout">
        <section className="panel profile-card">
          <div className="profile-hero">
            <div className="profile-avatar">{user?.name?.[0] || "A"}</div>
            <div>
              <h2>{user?.name}</h2>
              <span>@{user?.username}</span>
              <p>
                Level {user?.level} · {user?.xp} XP
              </p>
            </div>
          </div>
          <div className="profile-form">
            {editing ? (
              <label>
                Display name
                <input value={name} onChange={(e) => setName(e.target.value)} />
              </label>
            ) : (
              <div className="profile-field">
                <span>Name</span>
                <b>{user?.name}</b>
              </div>
            )}
            <div className="profile-field">
              <span>
                <Mail size={15} /> Email
              </span>
              <b>{user?.email}</b>
            </div>
            <div className="profile-field">
              <span>Native language</span>
              <b>{user?.nativeLanguage}</b>
            </div>
            <div className="profile-field">
              <span>Learning language</span>
              <b>{user?.learningLanguage}</b>
            </div>
          </div>
          <div className="profile-actions">
            {editing ? (
              <button className="btn btn-primary" onClick={save}>
                <Check size={15} />
                <span>Save changes</span>
              </button>
            ) : (
              <button
                className="btn btn-ghost"
                onClick={() => setEditing(true)}
              >
                <Edit3 size={15} />
                <span>Edit profile</span>
              </button>
            )}
          </div>
        </section>
        <section className="panel">
          <div className="eyebrow">LEARNING GOAL</div>
          <h3>Become conversational.</h3>
          <p className="muted">
            TalkSphere is currently focused on helping you build confidence in{" "}
            {user?.learningLanguage || "French"} through everyday conversation.
          </p>
          <div className="profile-goal">
            <MapPin size={17} />
            <div>
              <b>Current orbit</b>
              <span>
                {user?.nativeLanguage} → {user?.learningLanguage}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
