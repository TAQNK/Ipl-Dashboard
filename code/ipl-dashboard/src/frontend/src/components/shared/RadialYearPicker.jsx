import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const CX = 202;
const CY = 184;
const R = 130;
const clamp = (n, max) => Math.max(0, Math.min(max, n));

export function RadialYearPicker({ years, value, onChange }) {
  const ordered = useMemo(() => [...years].sort((a, b) => Number(a) - Number(b)), [years]);
  const selected = Math.max(0, ordered.findIndex((year) => String(year) === String(value)));
  const [position, setPosition] = useState(selected);
  const [expanded, setExpanded] = useState(false);
  const positionRef = useRef(selected);
  const root = useRef(null);
  const frame = useRef(0);
  const wheelTimer = useRef(0);
  const drag = useRef(null);
  const suppressClick = useRef(false);
  const callback = useRef(onChange);
  const selectedRef = useRef(selected);
  const reduced = useRef(false);
  const max = Math.max(0, ordered.length - 1);

  useEffect(() => { callback.current = onChange; }, [onChange]);
  const stop = useCallback(() => {
    cancelAnimationFrame(frame.current);
    clearTimeout(wheelTimer.current);
  }, []);
  const place = useCallback((p) => {
    positionRef.current = clamp(p, max);
    setPosition(positionRef.current);
  }, [max]);

  const settle = useCallback((target) => {
    stop();
    const end = clamp(Math.round(target), max);
    const finish = () => {
      place(end);
      if (end !== selectedRef.current) callback.current(ordered[end]);
    };
    if (reduced.current) { finish(); return; }
    const start = positionRef.current;
    const time = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - time) / 260);
      const ease = 1 - Math.pow(1 - t, 3);
      place(start + (end - start) * ease);
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else finish();
    };
    frame.current = requestAnimationFrame(tick);
  }, [max, ordered, place, stop]);

  useEffect(() => {
    selectedRef.current = selected;
    stop();
    place(selected);
  }, [selected, place, stop]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { reduced.current = media.matches; };
    update();
    media.addEventListener("change", update);
    return () => { media.removeEventListener("change", update); stop(); };
  }, [stop]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const wheel = (event) => {
      if (event.ctrlKey) return;
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 300 : 1);
      if (!delta) return;
      const next = clamp(positionRef.current + delta / 65, max);
      if (next === positionRef.current) return;
      event.preventDefault();
      stop();
      place(next);
      wheelTimer.current = window.setTimeout(() => settle(positionRef.current), 140);
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [max, place, settle, stop]);

  function pointerDown(event) {
    if (event.button !== 0) return;
    stop();
    suppressClick.current = false;
    drag.current = { id: event.pointerId, y: event.clientY, lastY: event.clientY,
      lastTime: performance.now(), velocity: 0, moved: false };
  }
  function pointerMove(event) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dy = event.clientY - d.lastY;
    const now = performance.now();
    if (Math.abs(event.clientY - d.y) > 5 && !d.moved) {
      d.moved = true;
      root.current?.setPointerCapture(event.pointerId);
    }
    if (d.moved) {
      const change = -dy / 38;
      d.velocity = Math.max(-0.035, Math.min(0.035, change / Math.max(8, now - d.lastTime)));
      place(positionRef.current + change);
      d.lastY = event.clientY;
      d.lastTime = now;
    }
  }
  function pointerUp(event) {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (d.moved) {
      suppressClick.current = true;
      const velocity = performance.now() - d.lastTime > 80 ? 0 : d.velocity;
      const target = clamp(positionRef.current + velocity * 100, max);
      if (reduced.current) { settle(positionRef.current); return; }
      stop();
      let speed = velocity;
      let previous = performance.now();
      const coast = (now) => {
        const dt = Math.min(32, now - previous);
        previous = now;
        speed *= Math.exp(-dt / 90);
        const next = clamp(positionRef.current + speed * dt, max);
        place(next);
        if (Math.abs(speed) > .001 && next > 0 && next < max) frame.current = requestAnimationFrame(coast);
        else settle(Math.abs(speed) > .001 ? next : Math.round(next));
      };
      if (Math.abs(target - positionRef.current) > .1) frame.current = requestAnimationFrame(coast);
      else settle(positionRef.current);
    } else settle(positionRef.current);
  }
  function keyDown(event) {
    const current = Math.round(positionRef.current);
    const targets = { ArrowUp: current + 1, ArrowRight: current + 1,
      ArrowDown: current - 1, ArrowLeft: current - 1,
      PageUp: current + 4, PageDown: current - 4, Home: 0, End: max };
    if (event.key in targets) { event.preventDefault(); settle(targets[event.key]); }
  }

  if (!ordered.length) return null;
  const active = Math.round(position);
  const step = 160 / Math.max(1, max);
  const pointerAngle = 100 + position * step;
  return <aside className={"radial-picker" + (expanded ? " expanded" : "")} aria-label="Season picker">
    <button className="dial-toggle" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
      <span>Season</span><b>{value}</b>
    </button>
    <div className="dial-visual" ref={root} tabIndex={0} role="slider" aria-label="Season year"
      aria-valuemin={Number(ordered[0])} aria-valuemax={Number(ordered[max])}
      aria-valuenow={Number(ordered[active])} aria-valuetext={String(ordered[active])}
      onKeyDown={keyDown} onPointerDown={pointerDown} onPointerMove={pointerMove}
      onPointerUp={pointerUp} onPointerCancel={() => { drag.current = null; settle(positionRef.current); }}>
      <svg className="dial-face" viewBox="0 0 206 368" aria-hidden="true">
        <circle cx={CX} cy={CY} r="175" fill="#1d3026" stroke="#607752" strokeWidth="1"/>
        <circle cx={CX} cy={CY} r="165" fill="none" stroke="#a1bb7a" strokeOpacity=".35"/>
        {Array.from({length: 85}, (_, i) => {
          const a = i * Math.PI * 2 / 85;
          const r = i % 5 === 0 ? 150 : 157;
          return <line key={i} x1={CX + r * Math.cos(a)} y1={CY + r * Math.sin(a)}
            x2={CX + 163 * Math.cos(a)} y2={CY + 163 * Math.sin(a)}
            stroke="#c7db9d" strokeOpacity={i % 5 === 0 ? .7 : .3}/>;
        })}
        <circle cx={CX} cy={CY} r="98" fill="none" stroke="#a1bb7a" strokeOpacity=".23" strokeDasharray="3 4"/>
        <g transform={"rotate(" + (pointerAngle - 180) + " " + CX + " " + CY + ")"}>
          <path d="M103 184l10-6v12z" fill="#d4f776"/>
        </g>
      </svg>
      {ordered.map((year, i) => {
        const angle = (100 + i * step) * Math.PI / 180;
        const x = CX + R * Math.cos(angle);
        const y = CY + R * Math.sin(angle);
        return <button key={year} type="button" tabIndex={-1} aria-hidden="true"
          className={"dial-year" + (i === active ? " selected" : "")}
          style={{left: x, top: y}}
          onClick={() => { if (!suppressClick.current) settle(i); suppressClick.current = false; }}>
          {year}
        </button>;
      })}
      <div className="dial-readout" aria-hidden="true"><span>SEASON</span><b>{ordered[active]}</b><i>IPL</i></div>
    </div>
    <span className="dial-hint">SCROLL / DRAG</span>
  </aside>;
}

