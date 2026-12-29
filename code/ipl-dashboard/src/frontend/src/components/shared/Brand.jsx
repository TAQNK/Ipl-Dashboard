import { Link } from "react-router";

export function Brand() {
  return <Link className="brand" to="/" aria-label="IPL Mojj home">
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="currentColor" />
      <path d="M12 27 18 11h11l-6 16z" fill="none" stroke="#d4f776" strokeWidth="2.2" strokeLinejoin="round"/>
      <path d="m13 22 11 0M16 16h11M10 29h15" stroke="#d4f776" strokeWidth="2.2" strokeLinecap="round"/>
    </svg>
    <span>IPL Mojj<span className="brand-period">.</span></span>
  </Link>;
}

