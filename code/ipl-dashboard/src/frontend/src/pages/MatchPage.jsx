import { useEffect, useState } from "react";
import { useParams  , Link} from "react-router";
import { ArrowUpRight } from "lucide-react";
const MatchPage = () => {
  const [matchesData, setMatchesData] = useState([]);
  const { teamName  , year} = useParams();
  
  useEffect(() => {
    if (!teamName) return;

    fetch(
      `http://localhost:8081/team/${encodeURIComponent(teamName)}/matches?year=${encodeURIComponent(year)}`
    )
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(setMatchesData)
      .catch(console.error);
  }, [teamName]);

  return (
      <div className="mx-auto max-w-5xl pt-20">
        <header className="mb-8 ">
          

         
        {/* Team Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-pink-200 bg-linear-to-br from-[#ffe2ed] via-[#fff0e6] to-[#ffdfb3] p-7 shadow-lg shadow-pink-200/40 md:p-12">

          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full bg-[#ed1460]/20 blur-3xl motion-safe:animate-pulse" />

          <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-[#f6a139]/30 blur-3xl" />

          

          <h1 className="mt-5 bg-linear-to-r from-[#a80c48] via-[#d51a59] to-[#b75115] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-6xl">
            {teamName}<span className="h-full align-top rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 -tracking-wide ">
            IPL Season {year}
          </span>
          </h1>

          <p className="mt-3 text-sm font-medium text-slate-600 md:text-lg">
            Team matches 
          </p>
        </section>
          <p className="mt-2 text-amber-50">
            Match history · {matchesData.length} matches
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          {matchesData.map((match) => {
            const otherTeam = teamName === match.team1 ? match.team2 : match.team1;
              const otherTeamRoute = `/teams/${otherTeam}`;
            return (<article
              key={match.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-500">
                  {match.date}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Match
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <h2 className="flex-1 text-center text-lg font-bold">
                  {teamName}
                </h2>
                <span className="rounded-lg bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-600">
                  VS
                </span>
                <h2 className="flex-1 text-center text-lg font-bold">
                   <Link to={otherTeamRoute} className="flex gap-1 items-center"><span className=""> {otherTeam} </span> <ArrowUpRight/></Link> 
                </h2>
              </div>

              <div className="my-5 border-t border-slate-100" />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Venue</span>
                  <span className="text-right font-medium">{match.venue}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Player of the match</span>
                  <span className="text-right font-medium">
                    {match.playerOfMatch || "—"}
                  </span>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
                {match.matchWinner
                  ? `${match.matchWinner} won`
                  : match.result || "No winner recorded"}
              </div>
            </article>
)})}
        </div>

        {matchesData.length === 0 && (
          <p className="rounded-xl bg-white p-6 text-center text-slate-500">
            No matches to display.
          </p>
        )}
      </div>
  );
};

export default MatchPage;