import type { Metadata } from "next";
import Link from "next/link";
import AdminDate from "@/components/AdminDate";
import Kanban from "@/components/Kanban";
import { demoBookings, demoToday, demoWeek } from "@/lib/data";

export const metadata: Metadata = { title: 'Admin', robots: { index: false, follow: false } };

export default function Page() {
  return (
    <>
        <div className="admin">
          <aside className="side">
            <span className="side-title kicker" style={{"padding": "8px 12px 12px"}}>Workshop OS</span>
            <Link className="on" href="/admin"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>Overview</Link>
            <Link href="/admin"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>Bookings<span className="badge-n">6</span></Link>
            <Link href="/admin"><svg viewBox="0 0 24 24"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>Car offers<span className="badge-n" style={{"background": "var(--blue)"}}>4</span></Link>
            <Link href="/admin"><svg viewBox="0 0 24 24"><path d="M3 17h2m4 0h6m4 0h2v-5l-3-5H8l-3 5H3z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>Towing</Link>
            <Link href="/admin"><svg viewBox="0 0 24 24"><path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8"/></svg>Parts</Link>
            <Link href="/admin"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg>Reviews</Link>
            <Link href="/admin"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>Settings</Link>
          </aside>
          <div style={{"display": "grid", "gap": "16px"}}>
            <div className="tile" style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "16px", "flexWrap": "wrap"}}>
              <div><span className="tag sd">Demo data</span><h2 style={{"fontSize": "clamp(28px,3vw,40px)", "marginTop": "12px"}}>Good morning, Dom.</h2><AdminDate /></div>
              <div style={{"display": "flex", "gap": "8px", "flexWrap": "wrap"}}><input className="input" style={{"width": "240px", "height": "46px"}} placeholder="Search plate, name, VIN…" aria-label="Search" /><button className="btn btn-ink btn-sm" style={{"height": "46px"}} type="button" data-toast="New booking form would open here.">+ New booking</button></div>
            </div>
            <div className="bento">
              <div className="tile kpi c3"><div style={{"display": "flex", "justifyContent": "space-between"}}><span className="muted" style={{"fontSize": "14px"}}>Bookings today</span><span className="d">+2</span></div><div className="v" style={{"marginTop": "18px"}}>6</div><svg className="spark" viewBox="0 0 120 44" preserveAspectRatio="none"><path d="M0 34 L15 30 L30 32 L45 22 L60 26 L75 16 L90 20 L105 10 L120 12" fill="none" stroke="#0b0d12" strokeWidth="2"/></svg></div>
              <div className="tile kpi c3"><div style={{"display": "flex", "justifyContent": "space-between"}}><span className="muted" style={{"fontSize": "14px"}}>Cars in shop</span><span className="d">+1</span></div><div className="v" style={{"marginTop": "18px"}}>11</div><svg className="spark" viewBox="0 0 120 44" preserveAspectRatio="none"><path d="M0 30 L15 28 L30 20 L45 24 L60 18 L75 22 L90 14 L105 16 L120 8" fill="none" stroke="#ff5a1f" strokeWidth="2"/></svg></div>
              <div className="tile kpi c3"><div style={{"display": "flex", "justifyContent": "space-between"}}><span className="muted" style={{"fontSize": "14px"}}>Open car offers</span><span className="d">+3</span></div><div className="v" style={{"marginTop": "18px"}}>4</div><svg className="spark" viewBox="0 0 120 44" preserveAspectRatio="none"><path d="M0 36 L15 34 L30 30 L45 32 L60 24 L75 20 L90 22 L105 14 L120 10" fill="none" stroke="#2f5bff" strokeWidth="2"/></svg></div>
              <div className="tile kpi c3"><div style={{"display": "flex", "justifyContent": "space-between"}}><span className="muted" style={{"fontSize": "14px"}}>Parts waiting</span><span className="d dn">-1</span></div><div className="v" style={{"marginTop": "18px"}}>3</div><svg className="spark" viewBox="0 0 120 44" preserveAspectRatio="none"><path d="M0 12 L15 16 L30 14 L45 22 L60 20 L75 26 L90 24 L105 30 L120 32" fill="none" stroke="#1f6b45" strokeWidth="2"/></svg></div>

              <div className="tile c8">
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "flexWrap": "wrap"}}><h3>Jobs this week</h3><div className="seg" style={{"width": "240px"}}><button type="button" className="on">Week</button><button type="button">Month</button><button type="button">Year</button></div></div>
                <div className="bars">
        {demoWeek.map(([d, v], i) => (
          <div key={d} title={`${v} jobs`}>
            <span className="mono" style={{ fontSize: 12 }}>{v}</span>
            <i className={i === 3 ? "hi" : undefined} style={{ height: Math.round((v / 11) * 150) }} />
            <small>{d}</small>
          </div>
        ))}
      </div>
              </div>
              <div className="tile dark c4">
                <h3>Today</h3>
                <div style={{ marginTop: 12 }}>
        {demoToday.map(([t, l, c]) => (
          <div className="list-row" key={t}>
            <span className="mono muted" style={{ fontSize: 13 }}>{t}</span>
            <span style={{ flex: 1, marginLeft: 14 }}>{l}</span>
            <span className={`tag ${c}`} style={{ height: 10, width: 10, padding: 0, borderRadius: "50%" }} />
          </div>
        ))}
      </div>
              </div>

              <div className="tile c12">
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "flexWrap": "wrap", "marginBottom": "10px"}}><h3>Upcoming bookings</h3><span className="chip">Next 7 days</span></div>
                <div className="tbl-wrap"><table><thead><tr><th>Customer</th><th>Vehicle</th><th>Service</th><th>When</th><th>Status</th><th></th></tr></thead><tbody>
        {demoBookings.map((r) => (
          <tr key={r[0]}>
            <td><div className="who"><span className="av" style={{ width: 34, height: 34, fontSize: 12, background: "#0b0d12" }}>{r[0].slice(-1)}</span><b style={{ fontSize: 14 }}>{r[0]}</b></div></td>
            <td>{r[1]}</td>
            <td className="muted">{r[2]}</td>
            <td className="mono" style={{ fontSize: 13 }}>{r[3]}</td>
            <td><span className={`tag ${r[5]}`}>{r[4]}</span></td>
            <td><button className="btn btn-ghost btn-sm" type="button" data-toast="Booking details would open here.">Open</button></td>
          </tr>
        ))}
      </tbody></table></div>
              </div>

              <div className="tile c12">
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "12px", "flexWrap": "wrap", "marginBottom": "16px"}}><h3>Car offers pipeline</h3><span className="chip">Drag to move · prototype</span></div>
                <Kanban />
              </div>
            </div>
          </div>
        </div>
    </>
  );
}
