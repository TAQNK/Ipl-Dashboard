const base = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8081").replace(/\/$/, "");

async function get(path, signal) {
  const response = await fetch( base + path, { signal });
  if (!response.ok) throw new Error("The data service returned " + response.status + ".");
  return response.json();
}

export const getTeams = (signal) => get("/team", signal);
export const getTeam = (name, signal) => get("/team/" + encodeURIComponent(name), signal);
export const getMatches = (name, year, signal) =>
  get("/team/" + encodeURIComponent(name) + "/matches?year=" + encodeURIComponent(year), signal);

