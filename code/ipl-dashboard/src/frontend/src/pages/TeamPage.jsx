import { useEffect, useState } from "react";

import { useParams } from "react-router";
import {
  Trophy,
  Activity,
  TrendingUp,
  MapPin,
  CalendarDays,
  Award,
} from "lucide-react";

export const TeamPage = () => {
  const [team, setTeam] = useState(null);
  const {teamName} = useParams();
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTeamData = () => {
      fetch(`/team/${encodeURIComponent(teamName)}`)
        .then((res) => res.json())
        .then((data) => {
          // console.log(data);
          return setTeam(data);
        })
        .catch((err) => console.error(err));
    };
    fetchTeamData();
  }, []);

  if (error) return <p>{error}</p>;
if (!team) return <p className="p-6">Loading team data...</p>;

  const winRate = team.totalMatches
    ? Math.round((team.totalWins / team.totalMatches) * 100)
    : 0;

  
  const stats = [
    {
      label: "Total Matches",
      value: team.totalMatches,
      icon: Activity,
      color: "bg-blue-100 text-blue-600",
    },
    {
      label: "Total Wins",
      value: team.totalWins,
      icon: Trophy,
      color: "bg-orange-100 text-orange-600",
    },
    {
      label: "Win Rate",
      value: `${winRate}%`,
      icon: TrendingUp,
      color: "bg-emerald-100 text-emerald-600",
    },
  ];
  return (
     <main className="min-h-screen bg-linear-to-br px-4 py-10 text-slate-900 md:px-10">
      <style>{`
        @keyframes card-enter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div className="mx-auto max-w-6xl space-y-8 mt-8">

        {/* Team Hero */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-pink-200 bg-linear-to-br from-[#ffe2ed] via-[#fff0e6] to-[#ffdfb3] p-7 shadow-lg shadow-pink-200/40 md:p-12">

          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-64 w-64 rounded-full bg-[#ed1460]/20 blur-3xl motion-safe:animate-pulse" />

          <div className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-56 w-56 rounded-full bg-[#f6a139]/30 blur-3xl" />

          

          <h1 className="mt-5 bg-linear-to-r from-[#a80c48] via-[#d51a59] to-[#b75115] bg-clip-text text-4xl font-extrabold tracking-tight text-transparent md:text-6xl">
            {team.teamName}
          </h1>

          <p className="mt-3 text-sm font-medium text-slate-600 md:text-lg">
            Team performance, statistics and recent match insights.
          </p>
        </section>

        {/* Statistics Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map(({ label, value, icon: Icon, color }, index) => (
            <article
              key={label}
              style={{ animationDelay: `${index * 120}ms` }}
              className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-md shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-safe:animate-[card-enter_0.6s_ease_both] motion-reduce:transform-none"
            >
              <div className="flex items-center justify-between">
                <span className={`grid h-12 w-12 place-items-center rounded-2xl ${color}`}>
                  <Icon size={24} />
                </span>

                <span className="text-xs font-medium tracking-widest text-slate-400">
                  0{index + 1}
                </span>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {label}
              </p>

              <p className="mt-1 text-4xl font-bold tabular-nums tracking-tight text-slate-900">
                {value}
              </p>
            </article>
          ))}
        </section>

        {/* Win Rate */}
        <section className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-md shadow-slate-200/50">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">
              Win Performance
            </h2>

            <span className="rounded-full bg-pink-50 px-3 py-1 font-bold text-pink-700">
              {winRate}%
            </span>
          </div>

          <div
            role="progressbar"
            aria-label="Win rate"
            aria-valuenow={winRate}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-3 overflow-hidden rounded-full bg-slate-100"
          >
            <div
              className="h-full rounded-full bg-linear-to-r from-[#ed1460] to-[#f6a139] transition-[width] duration-1000 ease-out motion-reduce:transition-none"
              style={{ width: `${winRate}%` }}
            />
          </div>

          <p className="mt-3 text-sm text-slate-500">
            {team.totalWins} wins from {team.totalMatches} matches
          </p>
        </section>

        {/* Recent Matches */}
        <section>
          <div className="mb-5 flex items-center gap-3">
            <span className="h-8 w-1.5 rounded-full bg-linear-to-b from-[#ed1460] to-[#f6a139]" />

            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
              Recent Matches
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {team.matches?.map((match, index) => {
              const hasWinner = Boolean(match.matchWinner);
              const won = match.matchWinner === team.teamName;

              return (
                <article
                  key={match.id}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-md shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1 hover:border-pink-200 hover:shadow-xl motion-safe:animate-[card-enter_0.6s_ease_both] motion-reduce:transform-none"
                >
                  {/* Date and result */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <CalendarDays size={16} />
                      {match.date}
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold tracking-wide ${
                        !hasWinner
                          ? "bg-slate-100 text-slate-600"
                          : won
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-rose-100 text-rose-700"
                      }`}
                    >
                      {!hasWinner ? "NO RESULT" : won ? "WIN" : "LOSS"}
                    </span>
                  </div>

                  {/* Teams */}
                  <div className="my-5 flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-bold text-slate-900">
                      {match.team1}
                    </h3>

                    <span className="rounded-lg bg-orange-50 px-2 py-1 text-xs font-bold text-orange-700">
                      VS
                    </span>

                    <h3 className="text-lg font-bold text-slate-900">
                      {match.team2}
                    </h3>
                  </div>

                  {/* Venue */}
                  <div className="flex items-start gap-2 text-sm text-slate-500">
                    <MapPin className="mt-0.5 shrink-0 text-pink-500" size={16} />
                    <span>{match.venue || "Venue unavailable"}</span>
                  </div>

                  {/* Winner */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 text-sm">
                    <Award size={18} className="text-orange-500" />

                    <span className="text-slate-500">Winner</span>

                    <span className="font-semibold text-slate-800">
                      {match.matchWinner || "No result"}
                    </span>
                  </div>

                  {match.playerOfMatch && (
                    <p className="mt-2 text-sm text-slate-500">
                      Player of match{" "}
                      <span className="font-medium text-slate-800">
                        {match.playerOfMatch}
                      </span>
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          {!team.matches?.length && (
            <p className="rounded-2xl bg-white p-6 text-slate-500 shadow-sm">
              No recent matches available.
            </p>
          )}
        </section>

      </div>
    </main>
  );
};
