"use client";

import { useMemo, useState } from "react";
import { site } from "@/lib/data";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SLOTS = ["08:00", "09:00", "10:30", "12:00", "13:30", "15:00"];
const SERVICES = [
  ["Repair", "Diagnose & fix"],
  ["Inspection", "Check & test"],
  ["Towing", "We pick it up"],
  ["Paperwork", "Reg. & dereg."],
];

export default function BookingWidget() {
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [date, setDate] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [service, setService] = useState(SERVICES[0][0]);

  const cells = useMemo(() => {
    const y = month.getFullYear();
    const m = month.getMonth();
    const first = (new Date(y, m, 1).getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const out: ({ d: number; date: Date; disabled: boolean } | null)[] = Array(first).fill(null);
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m, d);
      out.push({ d, date: dt, disabled: dt < today || dt.getDay() === 0 });
    }
    return out;
  }, [month]);

  const shift = (n: number) => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));

  return (
    <div className="bento">
      <div className="tile c5">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <h3>{MONTHS[month.getMonth()]} {month.getFullYear()}</h3>
          <div style={{ display: "flex", gap: 6 }}>
            <button className="btn btn-ghost btn-icon" style={{ width: 40, height: 40 }} aria-label="Previous month" onClick={() => shift(-1)}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 3L5 8l5 5" /></svg>
            </button>
            <button className="btn btn-ghost btn-icon" style={{ width: 40, height: 40 }} aria-label="Next month" onClick={() => shift(1)}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 3l5 5-5 5" /></svg>
            </button>
          </div>
        </div>
        <div className="cal">
          {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => <span className="dow" key={d}>{d}</span>)}
          {cells.map((c, k) =>
            c ? (
              <button
                key={k}
                type="button"
                disabled={c.disabled}
                className={date?.getTime() === c.date.getTime() ? "on" : undefined}
                aria-pressed={date?.getTime() === c.date.getTime()}
                onClick={() => setDate(c.date)}
              >
                {c.d}
              </button>
            ) : (
              <span key={k} />
            ),
          )}
        </div>
      </div>

      <div className="tile c4">
        <h3>Service</h3>
        <div className="pick" style={{ gridTemplateColumns: "1fr 1fr", marginTop: 16 }}>
          {SERVICES.map(([name, sub]) => (
            <button key={name} type="button" className={service === name ? "on" : undefined} aria-pressed={service === name} onClick={() => setService(name)}>
              <b>{name}</b>
              <span className="muted" style={{ fontSize: 13 }}>{sub}</span>
            </button>
          ))}
        </div>
        <h3 style={{ marginTop: 28 }}>Time</h3>
        <div className="slots" style={{ marginTop: 16 }}>
          {SLOTS.map((t) => (
            <button key={t} type="button" className={slot === t ? "on" : undefined} aria-pressed={slot === t} onClick={() => setSlot(t)}>{t}</button>
          ))}
        </div>
      </div>

      <div className="tile dark c3" style={{ display: "grid", alignContent: "space-between", gap: 24 }}>
        <div>
          <span className="tag dk">Summary</span>
          <div className="list-row" style={{ marginTop: 18 }}><span className="muted">Service</span><b>{service}</b></div>
          <div className="list-row"><span className="muted">Date</span><b>{date ? date.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "—"}</b></div>
          <div className="list-row"><span className="muted">Time</span><b>{slot ?? "—"}</b></div>
          <div className="list-row"><span className="muted">Where</span><b>Weil i. S.</b></div>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          <button className="btn btn-orange" type="button" data-toast="Booking ready. Prototype only; use eTermin to book.">Confirm booking</button>
          <a className="btn btn-ghost" style={{ background: "transparent", color: "#fff", borderColor: "#2a2f3a" }} href={site.bookingUrl} target="_blank" rel="noopener noreferrer">Open eTermin</a>
        </div>
      </div>
    </div>
  );
}
