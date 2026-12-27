import { useEffect, useState } from "react";
import axios from "axios";

export const TeamPage = ({ teamName = "Delhi Capitals" }) => {
  const [team, setTeam] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTeamData = () => {
      fetch(`/team/Delhi%20Capitals`)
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
  if (!team) return <p>Loading...</p>;

  return (
    <div className="min-h-screen bg-linear-to-br from-[#ed1460] to-[#f6a139] p-6">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-xl">
        <h1 className="text-4xl font-bold">{team.teamName}</h1>

        <div className="my-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-gray-100 p-4">
            <p className="text-gray-600">Matches</p>
            <p className="text-3xl font-bold">{team.totalMatches}</p>
          </div>

          <div className="rounded-xl bg-gray-100 p-4">
            <p className="text-gray-600">Wins</p>
            <p className="text-3xl font-bold">{team.totalWins}</p>
          </div>
        </div>

        <h2 className="mb-4 text-xl font-bold">Recent Matches</h2>

        {team.matches?.map((match) => (
          <div
            key={match.id}
            className="mb-3 rounded-xl border border-gray-200 p-4"
          >
            <p className="text-sm text-gray-500">{match.date}</p>
            <p className="font-semibold">
              {match.team1} vs {match.team2}
            </p>
            <p className="text-sm">Venue: {match.venue}</p>
            <p className="mt-2 font-medium">Winner: {match.matchWinner}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
