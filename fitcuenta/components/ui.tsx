"use client";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { fmt } from "@/lib/formulas";

export function useTween(value: number, ms = 600): number {
  const [shown, setShown] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setShown(value); from.current = value; return; }
    const start = from.current, t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      const v = start + (value - start) * e;
      setShown(v); from.current = v;
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return shown;
}

export function Num({ value, digits = 0, suffix = "" }: { value: number; digits?: number; suffix?: string }) {
  const v = useTween(value);
  return <>{fmt(v, digits)}{suffix}</>;
}

export function NumberCell({ label, value, onChange, unit, decimal }: { label: string; value: string; onChange: (v: string) => void; unit: string; decimal?: boolean }) {
  const id = useId();
  return (
    <div className="cell">
      <label htmlFor={id}>{label}</label>
      <input id={id} inputMode={decimal ? "decimal" : "numeric"} value={value} onChange={(e) => onChange(e.target.value)} />
      <span className="u">{unit}</span>
    </div>
  );
}

export function Segmented<T extends string>({ label, options, value, onChange }: { label: string; options: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className="segc" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" aria-pressed={o.id === value} onClick={() => onChange(o.id)}>{o.label}</button>
      ))}
    </div>
  );
}

export function Picker<T extends string>({ label, options, value, onChange }: { label: string; options: { id: T; label: string; detail?: string }[]; value: T; onChange: (v: T) => void }) {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const current = options.find((o) => o.id === value);
  const choose = (id: T) => { onChange(id); setOpen(false); btn.current?.focus(); };
  return (
    <>
      <div className="cell">
        <button ref={btn} type="button" className="pick" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}>
          <span>{label}</span><span>{current?.label}</span>
        </button>
      </div>
      <div className={"optw" + (open ? " open" : "")}>
        <ul className="opts" id={listId} role="listbox" aria-label={label}>
          {options.map((o, i) => (
            <li key={o.id} role="option" tabIndex={open ? 0 : -1} aria-selected={o.id === value}
              style={{ transitionDelay: open ? `${i * 0.03}s` : "0s" }}
              onClick={() => choose(o.id)}
              onKeyDown={(e) => {
                const li = e.currentTarget;
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(o.id); }
                if (e.key === "ArrowDown") (li.nextElementSibling as HTMLElement | null)?.focus();
                if (e.key === "ArrowUp") (li.previousElementSibling as HTMLElement | null)?.focus();
                if (e.key === "Escape") { setOpen(false); btn.current?.focus(); }
              }}>
              <div>{o.label}{o.detail && <small>{o.detail}</small>}</div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

const C = 2 * Math.PI * 84;
export function BigRing({ arcs, children }: { arcs: { frac: number; color: string }[]; children: ReactNode }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => setReady(true)); return () => cancelAnimationFrame(r); }, []);
  return (
    <div className="ring">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="84" fill="none" stroke="var(--fill)" strokeWidth="22" />
        {arcs.map((a, i) => (
          <circle key={i} className="arc" cx="100" cy="100" r="84" fill="none" stroke={a.color} strokeWidth="22" strokeLinecap="round"
            strokeDasharray={`${ready ? C * Math.min(1, Math.max(0, a.frac)) : 0} ${C}`} />
        ))}
      </svg>
      <div className="in">{children}</div>
    </div>
  );
}

export function MiniRing({ frac, color }: { frac: number; color: string }) {
  const [ready, setReady] = useState(false);
  useEffect(() => { const r = requestAnimationFrame(() => setReady(true)); return () => cancelAnimationFrame(r); }, []);
  return (
    <svg viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="17" fill="none" stroke="var(--fill)" strokeWidth="6" />
      <circle className="arc" cx="22" cy="22" r="17" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" strokeDasharray={`${ready ? frac * 106.8 : 0} 200`} />
    </svg>
  );
}

export const num = (v: string) => parseFloat(v.replace(",", ".")) || 0;
