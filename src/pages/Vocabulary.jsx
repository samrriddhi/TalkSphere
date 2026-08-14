import React, { useMemo, useState } from "react";
import { Bookmark, Check, Search, Volume2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { vocabulary } from "../data/mockData";

export default function Vocabulary({ notify }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [known, setKnown] = useState([]);
  const categories = ["All", ...new Set(vocabulary.map(v => v.category))];
  const filtered = useMemo(() => vocabulary.filter(v => (category === "All" || v.category === category) && `${v.word} ${v.translation}`.toLowerCase().includes(query.toLowerCase())), [query, category]);
  return (
    <div>
      <PageHeader eyebrow="VOCABULARY" title="Words that stick." description="Search, save and review the vocabulary you meet throughout your learning journey." />
      <div className="toolbar"><div className="search-box large"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search words or translations..." /></div><div className="filter-tabs scroll">{categories.map(x=><button key={x} className={category===x?"active":""} onClick={()=>setCategory(x)}>{x}</button>)}</div></div>
      <div className="vocab-table panel">
        <div className="table-head"><span>Word</span><span>Translation</span><span>Pronunciation</span><span>Category</span><span>Action</span></div>
        {filtered.map(v => <div className="table-row" key={v.id}><div><b>{v.word}</b><small>{v.difficulty}</small></div><b>{v.translation}</b><span className="muted">{v.pronunciation}</span><span className="chip">{v.category}</span><div className="row-actions"><button onClick={()=>notify?.(`Playing ${v.word}.`)}><Volume2 size={16}/></button><button onClick={()=>setKnown(k=>k.includes(v.id)?k.filter(x=>x!==v.id):[...k,v.id])} className={known.includes(v.id)?"known":""}>{known.includes(v.id)?<Check size={16}/>:<Bookmark size={16}/>}</button></div></div>)}
      </div>
    </div>
  );
}