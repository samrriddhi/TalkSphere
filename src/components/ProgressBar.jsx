import React from "react";

export default function ProgressBar({ value, label, showValue = true }) {
  return (
    <div className="progress-wrap">
      {label && <div className="progress-label"><span>{label}</span>{showValue && <b>{value}%</b>}</div>}
      <div className="progress-track"><div className="progress-fill" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>
    </div>
  );
}