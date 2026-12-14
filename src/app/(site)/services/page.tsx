import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: 'Services', description: 'Repairs, inspections, towing, paperwork and weekly base visits for U.S.-spec vehicles near Stuttgart.' };

export default function Page() {
  return (
    <>
        <div className="hero" style={{"paddingBottom": "0"}}>
          <div className="wrap">
            <div className="head" style={{"marginBottom": "56px"}}>
              <span className="kicker"><i></i>Services</span>
              <h1 style={{"fontSize": "clamp(48px,6.4vw,96px)"}}>Built for American cars. <span className="serif" style={{"color": "var(--orange)"}}>Based</span> in Germany.</h1>
              <p className="lead">Six services under one roof, for U.S.-spec cars, trucks, SUVs and minivans.</p>
            </div>
            <div className="bento">
              <div className="tile photo c8 svc-hero rv" style={{"minHeight": "440px"}}><img src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=1800&q=80" alt="Hands with a wrench working on an engine" /><div className="pblur"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div className="over"><span className="tag dk">01</span><h3 style={{"fontSize": "34px", "marginTop": "12px"}}>Repairs &amp; diagnostics</h3><p style={{"opacity": ".85", "marginTop": "6px", "maxWidth": "50ch"}}>Engine, transmission, brakes, electrics and the warning lights in between, on U.S.-spec models including hard-to-source ones.</p></div></div>
              <div className="tile sg c4 rv" style={{"display": "grid", "alignContent": "space-between", "gap": "30px"}}><span className="tag sg">02</span><div><h3>Inspections &amp; testing</h3><p className="muted" style={{"marginTop": "8px"}}>Every vehicle is inspected and tested before it's handed back.</p></div></div>
              <div className="tile c4 rv" style={{"display": "grid", "alignContent": "space-between", "gap": "30px"}}><span className="tag or">03</span><div><h3>Towing</h3><p className="muted" style={{"marginTop": "8px"}}>Broken down or won't start? We'll bring it to the shop.</p></div></div>
              <div className="tile photo c4 rv" style={{"minHeight": "300px"}}><img src="https://images.unsplash.com/photo-1723099971299-3789db53604c?auto=format&fit=crop&w=1000&q=75" alt="A car raised on a lift" loading="lazy" /><div className="pblur"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div className="over"><h3>Stocked parts, short waits</h3></div></div>
              <div className="tile dark c4 rv" style={{"display": "grid", "alignContent": "space-between", "gap": "30px"}}><span className="tag dk">04</span><div><h3>We buy your car</h3><p className="muted" style={{"marginTop": "8px"}}>U.S.-spec vehicles in almost any condition.</p><Link className="btn btn-orange btn-sm" style={{"marginTop": "18px"}} href="/sell">Get an offer</Link></div></div>
              <div className="tile sd c6 rv" style={{"display": "grid", "alignContent": "space-between", "gap": "30px"}}><span className="tag sd">05</span><div><h3>German paperwork</h3><p className="muted" style={{"marginTop": "8px"}}>Help with buying, selling, registration and deregistration.</p></div></div>
              <div className="tile bl c6 rv" style={{"display": "grid", "alignContent": "space-between", "gap": "30px"}}><span className="tag bl">06</span><div><h3>Weekly base visits</h3><p className="muted" style={{"marginTop": "8px"}}>We travel to military installations across Germany to buy, sell and tow cars.</p></div></div>
            </div>
          </div>
        </div>
        <section className="sec">
          <div className="wrap bento">
            <div className="c4"><span className="kicker"><i></i>Questions</span><h2 style={{"marginTop": "20px"}}>Good to <span className="serif">know.</span></h2></div>
            <div className="faq c8">
              <details open><summary>Do you work on non-U.S. cars too?<i><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg></i></summary><p>We specialise in U.S.-spec vehicles. Call the front desk to ask about your car.</p></details>
              <details><summary>How do I book?<i><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg></i></summary><p>Book online and the confirmation arrives by email, or call 07157 5377196.</p></details>
              <details><summary>Where exactly is the shop?<i><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg></i></summary><p>Karl-Benz-Str. 17, 71093 Weil im Schönbuch. The entrance is across from the car wash.</p></details>
              <details><summary>Can you help when I PCS?<i><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg></i></summary><p>Yes. We buy U.S.-spec cars in almost any condition and handle paperwork, deregistration and towing.</p></details>
            </div>
          </div>
        </section>
    </>
  );
}
