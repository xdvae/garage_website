import type { Metadata } from "next";

export const metadata: Metadata = { title: 'Sell your car', description: 'A free, fast offer for your U.S.-spec car, truck, SUV or minivan. Paperwork, deregistration and towing handled.' };

export default function Page() {
  return (
    <>
        <div className="hero">
          <div className="wrap bento" style={{"alignItems": "start"}}>
            <div className="c5" style={{"position": "sticky", "top": "120px"}}>
              <span className="kicker"><i></i>We buy cars</span>
              <h1 style={{"fontSize": "clamp(48px,6vw,88px)", "marginTop": "24px"}}>Fast. Fair. <span className="serif" style={{"color": "var(--orange)"}}>Simple.</span></h1>
              <p className="lead" style={{"marginTop": "24px"}}>A free offer for your U.S.-spec car, truck, SUV or minivan, in almost any condition. Ideal before a PCS move.</p>
              <div style={{"display": "grid", "gap": "10px", "marginTop": "32px", "justifyItems": "start"}}>
                <span className="chip"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8.5l3 3 7-7"/></svg>Quick offer, fast payment</span>
                <span className="chip"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8.5l3 3 7-7"/></svg>Paperwork &amp; deregistration handled</span>
                <span className="chip"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8.5l3 3 7-7"/></svg>Towing if it can't drive</span>
              </div>
            </div>
            <div className="tile c7 wizard" style={{"padding": "clamp(24px,3.6vw,48px)"}}>
              <div className="wizard-steps" aria-hidden="true"><span className="done"></span><span></span><span></span></div>
              <div className="wstep on" data-step="1">
                <h3>What are you selling?</h3>
                <div className="pick" data-single>
                  <button type="button" className="on"><svg viewBox="0 0 24 24"><path d="M3 15h18v-3l-2-5H5l-2 5z"/><circle cx="7" cy="16" r="2"/><circle cx="17" cy="16" r="2"/></svg><b>Car</b></button>
                  <button type="button"><svg viewBox="0 0 24 24"><path d="M2 16h20v-4h-6V7H4l-2 5z"/><circle cx="6" cy="17" r="2"/><circle cx="18" cy="17" r="2"/></svg><b>Truck</b></button>
                  <button type="button"><svg viewBox="0 0 24 24"><path d="M3 16h18v-5l-3-5H6L3 11z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M3 11h18"/></svg><b>SUV</b></button>
                  <button type="button"><svg viewBox="0 0 24 24"><path d="M2 16h20V9l-4-3H6L2 10z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg><b>Minivan</b></button>
                </div>
                <div className="form-grid">
                  <div className="field"><label htmlFor="s-make">Make</label><select id="s-make" className="input"><option>Ford</option><option>Chevrolet</option><option>Jeep</option><option>Dodge</option><option>RAM</option><option>GMC</option><option>Other</option></select></div>
                  <div className="field"><label htmlFor="s-model">Model</label><input id="s-model" className="input" placeholder="e.g. Explorer" /></div>
                  <div className="field"><label htmlFor="s-year">Year</label><input id="s-year" className="input" inputMode="numeric" placeholder="2018" /></div>
                  <div className="field"><label htmlFor="s-miles">Mileage</label><input id="s-miles" className="input" inputMode="numeric" placeholder="62,000 mi" /></div>
                </div>
                <button className="btn btn-ink" type="button" data-next>Continue <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></button>
              </div>
              <div className="wstep" data-step="2">
                <h3>What condition is it in?</h3>
                <div className="seg" role="group" aria-label="Condition"><button type="button" className="on">Runs great</button><button type="button">Needs work</button><button type="button">Damaged</button></div>
                <div className="field"><label htmlFor="s-notes">Anything we should know?</label><textarea id="s-notes" className="input" placeholder="Warning lights, accident damage, when you PCS…"></textarea></div>
                <div className="field"><label>Do you need towing?</label><div style={{"display": "flex", "alignItems": "center", "gap": "12px"}}><button type="button" className="toggle" aria-pressed="false" aria-label="Towing needed"></button><span className="muted" style={{"fontSize": "14px"}}>Yes, it can't be driven</span></div></div>
                <div style={{"display": "flex", "gap": "10px"}}><button className="btn btn-ghost" type="button" data-prev>Back</button><button className="btn btn-ink" type="button" data-next>Continue</button></div>
              </div>
              <div className="wstep" data-step="3">
                <h3>Where should we send your offer?</h3>
                <div className="form-grid">
                  <div className="field"><label htmlFor="s-name">Name</label><input id="s-name" className="input" autoComplete="name" /></div>
                  <div className="field"><label htmlFor="s-mail">Email</label><input id="s-mail" className="input" type="email" autoComplete="email" /></div>
                  <div className="field full"><label htmlFor="s-phone">Phone or WhatsApp</label><input id="s-phone" className="input" type="tel" autoComplete="tel" /></div>
                </div>
                <div style={{"display": "flex", "gap": "10px"}}><button className="btn btn-ghost" type="button" data-prev>Back</button><button className="btn btn-orange" type="button" data-toast="Offer request ready. Prototype only, nothing sent.">Get my free offer</button></div>
              </div>
            </div>
            <div className="tile photo c4 rv" style={{"minHeight": "280px"}}><img src="https://images.unsplash.com/photo-1703127536846-ca9a59b001c7?auto=format&fit=crop&w=900&q=75" alt="A brown truck parked by the road" loading="lazy" /></div>
            <div className="tile photo c4 rv" style={{"minHeight": "280px"}}><img src="https://images.unsplash.com/photo-1694960047445-cfa6c7278197?auto=format&fit=crop&w=900&q=75" alt="An old red truck" loading="lazy" /></div>
            <div className="tile photo c4 rv" style={{"minHeight": "280px"}}><img src="https://images.unsplash.com/photo-1770739522826-f8afddcb2628?auto=format&fit=crop&w=900&q=75" alt="A vintage white pickup on a street" loading="lazy" /></div>
          </div>
        </div>
    </>
  );
}
