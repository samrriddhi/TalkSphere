import React from "react";
import { ArrowRight, Play, Sparkles } from "lucide-react";

export default function Button({ children, variant = "primary", icon, className = "", ...props }) {
  const Icon = icon === "play" ? Play : icon === "spark" ? Sparkles : ArrowRight;
  return (
    <button className={`btn btn-${variant} ${className}`} {...props}>
      <span>{children}</span>
      {icon !== null && <Icon size={16} />}
    </button>
  );
}