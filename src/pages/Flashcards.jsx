import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCw, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import { vocabulary } from "../data/mockData";

export default function Flashcards({ notify }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = vocabulary[index % vocabulary.length];
  const { user, updateUser } = useAuth();
  const [saving, setSaving] = useState(false);
  const next = async (known) => {
    if (saving) return;
    setSaving(true);
    try {
      const words = user?.knownWords || [];
      await updateUser({knownWords: known ? [...new Set([...words, card.id])] : words.filter(id => id !== card.id)});
    } catch (error) {
      notify?.(error.message, "error");
      return;
    } finally { setSaving(false); }
    notify?.(known ? "Marked as known." : "We'll review this one again.");
    setFlipped(false);
    setIndex((index + 1) % vocabulary.length);
  };
  return (
    <div>
      <PageHeader eyebrow="FLASHCARDS" title="One word at a time." description="Flip, recall and keep moving. Repetition turns recognition into confidence." />
      <div className="flashcard-layout">
        <div className={`flashcard ${flipped ? "flipped" : ""}`} role="button" tabIndex={0} aria-label="Flip flashcard" onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setFlipped(v=>!v);}}} onClick={() => setFlipped(!flipped)}>
          <div className="flashcard-face front"><span>FRENCH</span><h2>{card.word}</h2><p>Click to reveal</p></div>
          <div className="flashcard-face back"><span>ENGLISH</span><h2>{card.translation}</h2><p>{card.pronunciation}</p></div>
        </div>
        <div className="flash-controls"><span>{index + 1} / {vocabulary.length}</span><div><button aria-label="Review again" className="round-action bad" disabled={saving} onClick={()=>next(false)}><X size={19}/></button><button aria-label="Flip card" className="round-action neutral" onClick={()=>setFlipped(!flipped)}><RotateCw size={18}/></button><button aria-label="Mark as known" className="round-action good" disabled={saving} onClick={()=>next(true)}><Check size={19}/></button></div><div className="flash-progress"><div style={{width:`${((index+1)/vocabulary.length)*100}%`}}/></div></div>
      </div>
      <div className="flash-tip"><ArrowLeft size={15}/> Don't rush. Try to recall the meaning before flipping.</div>
    </div>
  );
}