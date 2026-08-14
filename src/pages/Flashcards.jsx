import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, RotateCw, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { vocabulary } from "../data/mockData";

export default function Flashcards({ notify }) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = vocabulary[index % vocabulary.length];
  const next = (known) => {
    notify?.(known ? "Marked as known." : "We'll review this one again.");
    setFlipped(false);
    setIndex((index + 1) % vocabulary.length);
  };
  return (
    <div>
      <PageHeader eyebrow="FLASHCARDS" title="One word at a time." description="Flip, recall and keep moving. Repetition turns recognition into confidence." />
      <div className="flashcard-layout">
        <div className={`flashcard ${flipped ? "flipped" : ""}`} onClick={() => setFlipped(!flipped)}>
          <div className="flashcard-face front"><span>FRENCH</span><h2>{card.word}</h2><p>Click to reveal</p></div>
          <div className="flashcard-face back"><span>ENGLISH</span><h2>{card.translation}</h2><p>{card.pronunciation}</p></div>
        </div>
        <div className="flash-controls"><span>{index + 1} / {vocabulary.length}</span><div><button className="round-action bad" onClick={()=>next(false)}><X size={19}/></button><button className="round-action neutral" onClick={()=>setFlipped(!flipped)}><RotateCw size={18}/></button><button className="round-action good" onClick={()=>next(true)}><Check size={19}/></button></div><div className="flash-progress"><div style={{width:`${((index+1)/vocabulary.length)*100}%`}}/></div></div>
      </div>
      <div className="flash-tip"><ArrowLeft size={15}/> Don't rush. Try to recall the meaning before flipping.</div>
    </div>
  );
}