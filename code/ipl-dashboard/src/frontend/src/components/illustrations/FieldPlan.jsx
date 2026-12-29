export function FieldPlan() {
  return <div className="field-art" aria-hidden="true">
    <svg viewBox="0 0 620 380" preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id="field-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#b8d88c" strokeOpacity=".12" strokeWidth="1"/></pattern>
        <pattern id="grass" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><path d="M0 0v12" stroke="#bcda8d" strokeOpacity=".12" strokeWidth="2"/></pattern>
      </defs>
      <rect width="620" height="380" fill="url(#field-grid)"/>
      <g transform="translate(320 194) rotate(-18)">
        <ellipse rx="249" ry="155" fill="#263f33" stroke="#769563" strokeWidth="1"/>
        {Array.from({length: 11}, (_, i) => <ellipse key={i} rx={245-i*4.4} ry={151-i*3.1} fill="none" stroke="#8da877" strokeOpacity={.32+i*.025} strokeWidth="1"/>)}
        {Array.from({length: 72}, (_, i) => {
          const a = i * Math.PI / 36;
          return <line key={i} x1={Math.cos(a)*204} y1={Math.sin(a)*121} x2={Math.cos(a)*248} y2={Math.sin(a)*154} stroke="#a3bb85" strokeOpacity=".33"/>;
        })}
        <ellipse rx="199" ry="118" fill="#38553a" stroke="#bed88b" strokeWidth="1.5"/>
        <ellipse rx="196" ry="115" fill="url(#grass)"/>
        <ellipse rx="148" ry="86" fill="none" stroke="#b7d58a" strokeOpacity=".45" strokeDasharray="4 5"/>
        <path d="M-196 0H196M0-115V115" stroke="#bad48c" strokeOpacity=".23" strokeDasharray="3 4"/>
        <g transform="rotate(90)">
          <rect x="-42" y="-13" width="84" height="26" rx="2" fill="#b4b474" stroke="#e1e4a7"/>
          <path d="M-32-13v26M32-13v26M-27-10v20M27-10v20" stroke="#f1e8b0" strokeWidth="1.4"/>
          <path d="M-35-5v10M35-5v10" stroke="#263b2b" strokeWidth="2"/>
        </g>
        <circle cx="0" cy="0" r="4" fill="#d4f776"/>
      </g>
      <g stroke="#c8e698" strokeOpacity=".65" fill="none" strokeWidth="1">
        <path d="M345 156l51-59h82"/><path d="M171 276l-33 31H79"/>
      </g>
      <g fill="#d4f776" fontFamily="monospace" fontSize="9" letterSpacing="1.2">
        <text x="401" y="91">CENTRE PITCH</text><text x="79" y="322">BOUNDARY</text>
      </g>
    </svg>
    <span className="art-caption">FIELD PLAN <i/> 001</span>
  </div>;
}

