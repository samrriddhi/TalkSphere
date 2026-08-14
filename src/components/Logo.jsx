import React from "react";
import { Orbit } from "lucide-react";
import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link className="logo" to="/">
      <span className="logo-mark"><Orbit size={17} /></span>
      <span>Talk <b>Sphere</b></span>
    </Link>
  );
}