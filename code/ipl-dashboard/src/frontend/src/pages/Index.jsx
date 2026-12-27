import {  ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const teams = [
  "Mumbai Indians",
  "Pune Warriors",
  "Sunrisers Hyderabad",
  "Gujarat Titans",
  "Lucknow Super Giants",
  "Rajasthan Royals",
  "Kolkata Knight Riders",
  "Royal Challengers Bangalore",
  "Gujarat Lions",
  "Punjab Kings",
  "Rising Pune Supergiant",
  "Kochi Tuskers Kerala",
  "Delhi Capitals",
  "Kings XI Punjab",
  "Royal Challengers Bengaluru",
  "Deccan Chargers",
  "Rising Pune Supergiants",
  "Chennai Super Kings",
];

const subtitles = [
  "Explore teams, results and match statistics.",
  "Discover the numbers behind every rivalry.",
  "Compare team performances at a glance.",
  "Dive into the latest match insights.",
];

export const Index = ({ onSearch })=> {
  const [slide, setSlide] = useState(0);
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [message, setMessage] = useState("");

 
  const matches = query.trim()
    ? teams.filter((team) =>
        team.toLowerCase().includes(query.trim().toLowerCase()),
      )
    : [];

  function selectTeam(name) {
    setFocused(false);
    setQuery(name);
    setMessage("");
    onSearch(name);
  }

  function submit(event) {
    event.preventDefault();
    if (!query.trim()) return;
    if (matches.length) selectTeam(matches[0]);
    else setMessage("No matching team found. Try another team name.");
  }

  return (
  
   <section className=" h-screen flex min-h-[70vh] items-center justify-center overflow-hidden px-5 py-20 text-white">
     
     
      <div className="w-full max-w-3xl text-center">
        <h1 className="mb-3 mt-5 bg-gradient-to-r from-white via-[#ffc5a1] to-[#e9850a] bg-clip-text text-6xl font-extrabold leading-none tracking-tight text-transparent md:text-8xl">
  IPL Dashboard
</h1>
        <p
          key={slide}
          className="mb-8 min-h-[3rem] text-base text-slate-200 motion-safe:animate-[ipl-appear_0.55s_ease_both] md:text-xl"
        >
          {subtitles[slide]}
        </p>
        <div
          className="relative text-left"
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              setFocused(false);
          }}
        >
          <form
            onSubmit={submit}
            className="flex items-center gap-3 rounded-[28px] border border-white/30 bg-white px-5 py-3 text-slate-600 shadow-2xl focus-within:ring-4 focus-within:ring-[#f6a139]/60"
          >
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m16 16 5 5" />
            </svg>
            <input
              aria-label="Search IPL teams"
              placeholder="Search for an IPL team..."
              value={query}
              onFocus={() => setFocused(true)}
              onChange={(event) => {
                setQuery(event.target.value);
                setMessage("");
                setFocused(true);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") setFocused(false);
              }}
              className="min-w-0 flex-1 bg-transparent py-2 text-base text-slate-900 outline-none placeholder:text-slate-500"
            />
            <button
              type="submit"
              aria-label="Search"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ed1460] to-[#c34825] text-xl text-white transition hover:brightness-110"
            >
              <ArrowRight />
            </button>
          </form>
          {focused && matches.length > 0 && (
            <div className="absolute left-0 top-full z-20 mt-2 max-h-60 w-full overflow-auto rounded-2xl bg-white p-2 shadow-xl hide-scrollbar">
              {matches.map((name) => (
                <button
                  type="button"
                  key={name}
                  onClick={() => selectTeam(name)}
                  className="block w-full rounded-xl px-4 py-3 text-left text-slate-900 hover:bg-slate-100 focus-visible:bg-slate-100"
                >
                  {name}
                </button>
              ))}
            </div>
          )}
          
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm text-slate-300">Quick search</span>
          {["Chennai Super Kings", "Mumbai Indians", "Delhi Capitals"].map(
            (name) => (
              <button
                type="button"
                key={name}
                onClick={() => selectTeam(name)}
                className="rounded-full border border-white/20 bg-white/5 px-3 py-2 text-sm text-slate-100 transition hover:-translate-y-0.5 hover:bg-white/15 motion-reduce:transform-none"
              >
                {name}
              </button>
            ),
          )}
        </div>
      </div>
    </section>
  )

}
