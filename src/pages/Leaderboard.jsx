import React from "react";
import PageHeader from "../components/PageHeader";
import {Link} from "react-router-dom";
export default function Leaderboard(){return <div><PageHeader eyebrow="LEADERBOARD" title="Coming in Phase 2." description="Community rankings are not available yet."/><div className="panel"><p>Track your own actual learning achievements in the meantime.</p><Link className="btn btn-primary" to="/app/progress">View my progress</Link></div></div>;}
