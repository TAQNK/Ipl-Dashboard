import { useCallback, useState } from "react";
import { Search } from "lucide-react";
import { getTeams, getMatches } from "../services/ipl";
import { useResource } from "../hooks/useResource";
import { SeasonSelect } from "../components/shared/SeasonSelect";
import { ResourceState } from "../components/shared/States";
import { MatchList } from "../components/matches/MatchList";

function Results({ name, season, query }) {
  const loader = useCallback((signal) => getMatches(name, season, signal), [name, season]);
  const { data, loading, error, retry } = useResource(loader, name + season);
  const filtered = Array.isArray(data) ? data.filter((m) => [m.team1, m.team2, m.venue, m.matchWinner].some((v) => v?.toLowerCase().includes(query.toLowerCase().trim()))) : null;
  return <><ResourceState loading={loading} error={error} retry={retry}/>
    {filtered && <MatchList key={name + season + query} matches={filtered} team={name}/>}</>;
}

export default function MatchesPage() {
  const loader = useCallback((signal) => getTeams(signal), []);
  const { data: teams, loading, error, retry } = useResource(loader, "teams");
  const [selected, setSelected] = useState("");
  const [season, setSeason] = useState("2024");
  const [query, setQuery] = useState("");
  const name = selected || teams?.[0]?.teamName || "";
  return <div className="page-wrap detail-page">
    <div className="eyebrow section-kicker"><span>03</span> / MATCH ARCHIVE</div>
    <h1>Explore matches</h1><p className="page-description">Browse a franchise’s results by season.</p>
    <div className="filter-row">
      <label className="select-control"><span className="sr-only">Team</span><select value={name} onChange={(e) => setSelected(e.target.value)}>
        {(teams || []).map((t) => <option key={t.teamName} value={t.teamName}>{t.teamName}</option>)}
      </select></label>
      <SeasonSelect value={season} onChange={setSeason}/>
      <label className="search-box"><Search size={18}/><input aria-label="Filter matches" placeholder="Search opponent or venue" value={query} onChange={(e) => setQuery(e.target.value)}/></label>
    </div>
    <ResourceState loading={loading} error={error} retry={retry}/>
    {name && <Results name={name} season={season} query={query}/>}
  </div>;
}

