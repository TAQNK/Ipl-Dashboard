import { ChevronDown } from "lucide-react";
import { SEASONS } from "../../utils/cricket";

export function SeasonSelect({ value, onChange }) {
  return <label className="select-control"><span className="sr-only">Season</span>
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {SEASONS.map((year) => <option key={year} value={year}>{year} season</option>)}
    </select><ChevronDown size={16} aria-hidden="true"/>
  </label>;
}

