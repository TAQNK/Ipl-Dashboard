import { useCallback, useMemo, useState } from "react";
import { ArrowDown, Search, X } from "lucide-react";
import { getTeams } from "../services/ipl";
import { useResource } from "../hooks/useResource";
import { DIRECTORY_NAMES } from "../utils/cricket";
import { TeamCard } from "../components/teams/TeamCard";
import { FieldPlan } from "../components/illustrations/FieldPlan";

export function DiscoveryPage({ directoryOnly = false }) {
  const loader = useCallback((signal) => getTeams(signal), []);
  const { data, loading, error, retry } = useResource(loader, "teams");
  const [query, setQuery] = useState("");
  const teams = useMemo(() => Array.isArray(data)
    ? [...data].sort((a, b) => (b.totalMatches ?? 0) - (a.totalMatches ?? 0))
    : DIRECTORY_NAMES.map((teamName) => ({ teamName })), [data]);
  const filtered = teams.filter((team) => team.teamName.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="page-wrap">
    {!directoryOnly && <section className="hero">
      <FieldPlan/>
      <div className="hero-copy">
        <div className="eyebrow hero-eyebrow"><span className="live-dot"/> THE CRICKET ARCHIVE</div>
        <h1>The IPL, <em>in numbers.</em></h1>
        <p>Explore the teams, seasons and matches that shaped the Indian Premier League.</p>
        <a className="primary-button" href="#team-directory">Explore teams <ArrowDown size={17}/></a>
      </div>
      <div className="hero-foot"><span>SEASON COVERAGE</span><b>2008 — 2024</b></div>
    </section>}
    <section className={"directory" + (directoryOnly ? " directory-page" : "")} id="team-directory">
      <div className="section-heading">
        <div><div className="eyebrow section-kicker"><span>01</span> / TEAM DIRECTORY</div>
          <h2>{directoryOnly ? "Team directory" : "Explore the teams"}</h2>
          <p>Browse franchise records and match histories.</p>
        </div>
        <label className="search-box"><Search size={19}/><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search teams" aria-label="Search teams"/>
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={16}/></button>}
        </label>
      </div>
      <div className="directory-meta" aria-live="polite"><span>{filtered.length} {filtered.length === 1 ? "team" : "teams"}</span>
        {error && <span>Directory only · <button className="text-button" onClick={retry}>Retry statistics</button></span>}
        {loading && <span>Loading statistics…</span>}
      </div>
      {filtered.length ? <div className="team-grid">{filtered.map((team, index) => <TeamCard key={team.teamName} team={team} index={index}/>)}</div>
        : <div className="notice">No teams match “{query}”. <button className="text-button" onClick={() => setQuery("")}>Clear search</button></div>}
    </section>
  </div>;
}

