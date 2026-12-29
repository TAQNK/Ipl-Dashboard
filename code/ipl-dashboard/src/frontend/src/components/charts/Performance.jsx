import { winRate } from "../../utils/cricket";

export function Performance({ team }) {
  const rate = winRate(team);
  return <section className="performance">
    <div className="eyebrow">CAREER PERFORMANCE</div>
    <h2>Record at a glance</h2>
    <div className="stat-grid">
      {[["Matches played", team.totalMatches], ["Wins", team.totalWins], ["Win rate", rate + "%"]].map(([label, value]) =>
        <div className="stat" key={label}><strong>{value ?? "—"}</strong><span>{label}</span></div>)}
    </div>
    <div className="progress-track" role="progressbar" aria-label="Share of matches won" aria-valuenow={rate} aria-valuemin={0} aria-valuemax={100}><i style={{width: rate + "%"}}/></div>
    <p>{team.totalWins} wins from {team.totalMatches} matches</p>
  </section>;
}

