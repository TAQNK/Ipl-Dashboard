import { useCallback } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import { ArrowLeft } from "lucide-react";
import { getTeam, getMatches } from "../services/ipl";
import { useResource } from "../hooks/useResource";
import { TeamBadge } from "../components/teams/TeamCard";
import { identity, SEASONS } from "../utils/cricket";
import { SeasonSelect } from "../components/shared/SeasonSelect";
import { RadialYearPicker } from "../components/shared/RadialYearPicker";
import { ResourceState } from "../components/shared/States";
import { Performance } from "../components/charts/Performance";
import { MatchList } from "../components/matches/MatchList";

function History({ name, latestSeason }) {
  const [params, setParams] = useSearchParams();
  const season = SEASONS.includes(Number(params.get("season"))) ? params.get("season") : latestSeason;
  const loader = useCallback((signal) => getMatches(name, season, signal), [name, season]);
  const { data, loading, error, retry } = useResource(loader, name + season);
  return <section className="history-section">
    <RadialYearPicker years={SEASONS} value={season} onChange={(year) => setParams({ season: String(year) })}/>
    <div className="section-heading compact"><div><div className="eyebrow section-kicker"><span>02</span> / MATCH RECORDS</div><h2>Match history</h2></div>
      <SeasonSelect value={season} onChange={(year) => setParams({ season: year })}/>
    </div>
    <ResourceState loading={loading} error={error} retry={retry}/>
    {Array.isArray(data) && <MatchList key={name + season} matches={data} team={name}/>}
  </section>;
}

export default function TeamPage() {
  const { teamName } = useParams();
  const loader = useCallback((signal) => getTeam(teamName, signal), [teamName]);
  const { data: team, loading, error, retry } = useResource(loader, teamName);
  return <div className="page-wrap detail-page team-detail-page">
    <Link className="back-link" to="/teams"><ArrowLeft size={16}/> Team directory</Link>
    <ResourceState loading={loading} error={error} retry={retry}/>
    {team && <><section className="team-intro" style={{"--team-color": identity(team.teamName).color, "--team-tint": identity(team.teamName).tint}}>
      <TeamBadge name={team.teamName} large/><div><div className="eyebrow">FRANCHISE PROFILE</div><h1>{team.teamName}</h1><p>IPL historical record · 2008–2024</p></div>
    </section><Performance team={team}/><History name={teamName} latestSeason={SEASONS.includes(Number(team.matches?.[0]?.date?.slice(0, 4))) ? team.matches[0].date.slice(0, 4) : "2024"}/></>}
  </div>;
}

