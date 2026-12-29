import { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { Link } from "react-router";
import { formatDate, teamPath } from "../../utils/cricket";

function MatchRow({ match, team }) {
  const outcome = !match.matchWinner ? "No winner recorded" : match.matchWinner + " won";
  return <article className="match-row">
    <div className="match-date">{formatDate(match.date)}</div>
    <div className="match-main">
      <div className="match-teams"><Link to={teamPath(match.team1)}>{match.team1}</Link><span>vs</span><Link to={teamPath(match.team2)}>{match.team2}</Link></div>
      <p><MapPin size={15}/> {match.venue || "Venue unavailable"}</p>
      <details><summary>Match details</summary>
        <dl>{[["Winner", match.matchWinner], ["Player of the match", match.playerOfMatch], ["City", match.city], ["Toss winner", match.tossWinner], ["Toss decision", match.tossDecision]].filter(([,v]) => v).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </details>
    </div>
    <span className={"outcome" + (team && match.matchWinner === team ? " win" : "")}>{outcome}</span>
  </article>;
}

export function MatchList({ matches, team }) {
  const [page, setPage] = useState(1);
  const size = 10;
  const pages = Math.max(1, Math.ceil(matches.length / size));
  const current = Math.min(page, pages);
  if (!matches.length) return <div className="notice">No matches found for this selection.</div>;
  return <div className="match-list">
    {matches.slice((current-1)*size, current*size).map((match) => <MatchRow key={match.id} match={match} team={team}/>)}
    {pages > 1 && <div className="pagination"><span>Page {current} of {pages}</span>
      <button disabled={current === 1} onClick={() => setPage(current-1)} aria-label="Previous page"><ChevronLeft size={18}/></button>
      <button disabled={current === pages} onClick={() => setPage(current+1)} aria-label="Next page"><ChevronRight size={18}/></button>
    </div>}
  </div>;
}

