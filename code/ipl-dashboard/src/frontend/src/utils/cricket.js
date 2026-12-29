export const SEASONS = Array.from({ length: 17 }, (_, i) => 2024 - i);

const identities = {
  "Chennai Super Kings": ["CSK", "#e9ad16", "#fff1bd"],
  "Mumbai Indians": ["MI", "#2361a1", "#dceafa"],
  "Royal Challengers Bangalore": ["RCB", "#b72c39", "#f9e0df"],
  "Royal Challengers Bengaluru": ["RCB", "#b72c39", "#f9e0df"],
  "Kolkata Knight Riders": ["KKR", "#69469a", "#eae1f5"],
  "Rajasthan Royals": ["RR", "#bd467a", "#f7e1eb"],
  "Sunrisers Hyderabad": ["SRH", "#c45725", "#fae3d3"],
  "Delhi Capitals": ["DC", "#2854a1", "#dfe7f9"],
  "Punjab Kings": ["PBKS", "#b52d40", "#f8dfe3"],
  "Kings XI Punjab": ["KXIP", "#b52d40", "#f8dfe3"],
  "Gujarat Titans": ["GT", "#325267", "#dce8eb"],
  "Lucknow Super Giants": ["LSG", "#247a85", "#dbedef"],
  "Gujarat Lions": ["GL", "#b96828", "#f9e5ce"],
  "Pune Warriors": ["PWI", "#267e87", "#d9edef"],
  "Pune Warriors India": ["PWI", "#267e87", "#d9edef"],
  "Rising Pune Supergiant": ["RPS", "#aa547a", "#f5e1eb"],
  "Rising Pune Supergiants": ["RPS", "#aa547a", "#f5e1eb"],
  "Kochi Tuskers Kerala": ["KTK", "#80558c", "#eee3f1"],
  "Deccan Chargers": ["DC", "#52788b", "#dfebef"],
};

// Names from the previous team index remain useful for browsing while the service is offline.
export const DIRECTORY_NAMES = [
  "Chennai Super Kings", "Mumbai Indians", "Royal Challengers Bangalore",
  "Kolkata Knight Riders", "Rajasthan Royals", "Sunrisers Hyderabad",
  "Delhi Capitals", "Punjab Kings", "Gujarat Titans", "Lucknow Super Giants",
  "Kings XI Punjab", "Deccan Chargers", "Gujarat Lions", "Pune Warriors",
  "Rising Pune Supergiant", "Rising Pune Supergiants", "Kochi Tuskers Kerala",
];

export function identity(name = "") {
  const [short, color, tint] = identities[name] || [
    name.split(/\s+/).map((part) => part[0]).join("").slice(0, 4).toUpperCase(), "#49665b", "#dfeae3",
  ];
  return { short, color, tint };
}

export function winRate(team) {
  return team?.totalMatches ? Math.round((team.totalWins / team.totalMatches) * 100) : 0;
}

export function formatDate(value) {
  if (!value) return "Date unavailable";
  const date = new Date(value + "T12:00:00");
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat("en", {
    day: "numeric", month: "short", year: "numeric",
  }).format(date);
}

export function teamPath(name) {
  return "/teams/" + encodeURIComponent(name);
}

