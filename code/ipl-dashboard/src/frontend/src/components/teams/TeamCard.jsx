import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { identity, teamPath, winRate } from "../../utils/cricket";

export function TeamBadge({ name, large = false }) {
  const { short, color, tint } = identity(name);
  return <span className={"team-badge" + (large ? " large" : "")} style={{ "--team-color": color, "--team-tint": tint }} aria-hidden="true">
    <svg viewBox="0 0 64 64" className="badge-shape">
      <path d="M32 5 53 13v19c0 12-9 20-21 27C20 52 11 44 11 32V13z" fill="var(--team-color)" opacity=".14"/>
      <path d="M32 7 51 14v17c0 11-8 19-19 25C21 50 13 42 13 31V14z" fill="none" stroke="var(--team-color)" strokeWidth="1.4"/>
      <path d="M18 20 46 20M20 42 44 42" stroke="var(--team-color)" opacity=".45"/>
    </svg>
    <b>{short}</b>
  </span>;
}

export function TeamCard({ team, index }) {
  const rate = team.totalMatches != null ? winRate(team) : null;
  return <Link className="team-card" to={teamPath(team.teamName)} style={{ "--order": Math.min(index, 8) }}>
    <div className="card-top">
      <TeamBadge name={team.teamName}/>
      <span className="card-arrow"><ArrowUpRight size={18}/></span>
    </div>
    <h3>{team.teamName}</h3>
    <p className="card-meta">{team.totalMatches != null ? team.totalMatches + " matches played" : "Team archive"}</p>
    <div className="card-bottom">
      <span>Win rate</span><b>{rate == null ? "—" : rate + "%"}</b>
      <span className="mini-track"><i style={{ width: (rate ?? 0) + "%", background: identity(team.teamName).color }}/></span>
    </div>
  </Link>;
}

