import Link from "next/link";
import ColourSwitcher from "@/components/ColourSwitcher";

export default function Page() {
  return (
    <>
        <div className="hero">
          <div className="wrap">
            <div className="hero-top">
              <div>
                <span className="kicker fade-up"><i></i>American-owned · Stuttgart area · Since 2008</span>
                <h1 style={{"marginTop": "26px"}}>
                  <span className="line"><span>Stateside service.</span></span>
                  <span className="line"><span><span className="serif">German</span> precision.</span></span>
                </h1>
                <p className="lead fade-up d2">The repair shop the U.S. military community trusts with its American cars, trucks and SUVs. Parts come direct from U.S. suppliers, so you're back on the road, not waiting on a shipment.</p>
                <div className="hero-ctas fade-up d3">
                  <Link className="btn btn-ink" href="/book">Book a service <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></Link>
                  <Link className="btn btn-ghost" href="/sell"><span className="dot"></span>Get a cash offer</Link>
                </div>
              </div>
              <div className="hero-meta fade-up d4">
                <div className="avatars" aria-hidden="true">
                  <span style={{"background": "#2f5bff"}}>JM</span><span style={{"background": "#ff5a1f"}}>AR</span><span style={{"background": "#1f6b45"}}>KT</span><span style={{"background": "#0b0d12"}}>+</span>
                </div>
                <div className="stars" aria-label="Rated on Google"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg></div>
                <Link className="muted" style={{"fontSize": "14px"}} href="/reviews">Voted best repair shop in Stuttgart →</Link>
              </div>
            </div>

            <div className="bento hero-bento">
              <div className="tile photo hero-main c8 r2 fade-up d3">
                <img src="https://images.unsplash.com/photo-1756608653837-d9412d0d6630?auto=format&fit=crop&w=2000&q=80" alt="A white pickup truck parked at dusk under a sunset sky" fetchPriority="high" />
                <div className="float-tl glass award">
                  <span className="medal"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg></span>
                  <div><b>Best auto repair shop</b><small>U.S. Military Community · Stuttgart</small></div>
                </div>
                <div className="pblur"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                <div className="over">
                  <h3>Trucks, SUVs, minivans. If it was built for American roads, we know it.</h3>
                  <Link className="btn btn-ghost btn-sm" href="/services" style={{"background": "rgba(255,255,255,.9)"}}>Explore services</Link>
                </div>
              </div>

              <ColourSwitcher />

              <div className="tile dark c4 spot fade-up d4" style={{"display": "flex", "flexDirection": "column", "justifyContent": "space-between", "gap": "28px"}}>
                <div style={{"display": "flex", "justifyContent": "space-between", "alignItems": "start"}}>
                  <span className="tag dk">Since</span>
                  <span className="muted" style={{"fontSize": "13px"}}>Founded in Germany</span>
                </div>
                <div>
                  <div className="big-num">2008</div>
                  <p className="muted" style={{"marginTop": "10px"}}>Serving the U.S. military in Europe for nearly two decades.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

  
        <div className="sec-tight" style={{"paddingTop": "24px"}}>
          <div className="wrap">
            <p className="kicker" style={{"justifyContent": "center", "display": "flex", "marginBottom": "28px"}}>U.S.-spec specialists for</p>
            <div className="marquee" aria-label="Makes we service">
              <div className="marquee-track">
                <span>Ford</span><span>Chevrolet</span><span>Jeep</span><span>Dodge</span><span>RAM</span><span>GMC</span><span>Chrysler</span><span>Cadillac</span><span>Buick</span><span>Lincoln</span><span>Tesla</span><span>Toyota USA</span>
                <span aria-hidden="true">Ford</span><span aria-hidden="true">Chevrolet</span><span aria-hidden="true">Jeep</span><span aria-hidden="true">Dodge</span><span aria-hidden="true">RAM</span><span aria-hidden="true">GMC</span><span aria-hidden="true">Chrysler</span><span aria-hidden="true">Cadillac</span><span aria-hidden="true">Buick</span><span aria-hidden="true">Lincoln</span><span aria-hidden="true">Tesla</span><span aria-hidden="true">Toyota USA</span>
              </div>
            </div>
          </div>
        </div>

  
        <section className="sec" aria-labelledby="h-svc">
          <div className="wrap">
            <div className="head split">
              <div style={{"display": "grid", "gap": "22px"}}>
                <span className="kicker rv"><i></i>What we do</span>
                <h2 id="h-svc" className="rv">One shop for everything your car <span className="serif">needs</span> in Germany.</h2>
              </div>
              <p className="lead rv">From a check-engine light to the day you PCS. In English, with U.S. parts, and no upselling.</p>
            </div>

            <div className="bento">
              <Link href="/services" className="tile photo lift c7 r2 rv" style={{"minHeight": "520px"}}>
                <img src="https://images.unsplash.com/photo-1771340012319-0b4fca008b54?auto=format&fit=crop&w=1600&q=80" alt="A mechanic working on a car engine in a workshop" loading="lazy" />
                <span className="tag dk float-tl" style={{"backdropFilter": "blur(10px)"}}>01 · Core service</span>
                <div className="pblur"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                <div className="over">
                  <h3 style={{"fontSize": "clamp(26px,2.6vw,36px)"}}>Repairs &amp; diagnostics</h3>
                  <p style={{"opacity": ".85", "marginTop": "8px", "maxWidth": "44ch"}}>Cars, trucks, SUVs and minivans, including the hard-to-source U.S. models other shops turn down.</p>
                </div>
              </Link>
              <Link href="/services" className="tile lift sg c5 spot rv" style={{"display": "grid", "gap": "40px", "alignContent": "space-between"}}>
                <span className="arrow"><svg viewBox="0 0 16 16"><path d="M4 12L12 4M6 4h6v6"/></svg></span>
                <span className="ico" style={{"color": "var(--sage-ink)"}}><svg viewBox="0 0 24 24"><path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/></svg></span>
                <div><h3>Inspections &amp; testing</h3><p className="muted" style={{"marginTop": "8px"}}>Every vehicle is inspected and road-tested before it goes back to you.</p></div>
              </Link>
              <Link href="/services" className="tile lift sd c5 spot rv" style={{"display": "grid", "gap": "40px", "alignContent": "space-between"}}>
                <span className="arrow"><svg viewBox="0 0 16 16"><path d="M4 12L12 4M6 4h6v6"/></svg></span>
                <span className="ico" style={{"color": "var(--sand-ink)"}}><svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg></span>
                <div><h3>German paperwork, handled</h3><p className="muted" style={{"marginTop": "8px"}}>Registration, deregistration and the forms for buying or selling a car here.</p></div>
              </Link>
              <Link href="/services" className="tile lift c4 spot rv" style={{"display": "grid", "gap": "40px", "alignContent": "space-between"}}>
                <span className="arrow"><svg viewBox="0 0 16 16"><path d="M4 12L12 4M6 4h6v6"/></svg></span>
                <span className="ico"><svg viewBox="0 0 24 24"><path d="M3 17h2m4 0h6m4 0h2v-5l-3-5H8l-3 5H3z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg></span>
                <div><h3>Towing</h3><p className="muted" style={{"marginTop": "8px"}}>Broken down or won't start? We'll bring it in.</p></div>
              </Link>
              <Link href="/services" className="tile lift bl c4 spot rv" style={{"display": "grid", "gap": "40px", "alignContent": "space-between"}}>
                <span className="arrow"><svg viewBox="0 0 16 16"><path d="M4 12L12 4M6 4h6v6"/></svg></span>
                <span className="ico" style={{"color": "var(--blue)"}}><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span>
                <div><h3>Weekly base visits</h3><p className="muted" style={{"marginTop": "8px"}}>We drive to installations across Germany to buy, sell and tow.</p></div>
              </Link>
              <Link href="/sell" className="tile lift dark c4 spot rv" style={{"display": "grid", "gap": "40px", "alignContent": "space-between"}}>
                <span className="arrow"><svg viewBox="0 0 16 16"><path d="M4 12L12 4M6 4h6v6"/></svg></span>
                <span className="ico" style={{"background": "rgba(255,255,255,.08)", "borderColor": "rgba(255,255,255,.12)", "color": "var(--orange)"}}><svg viewBox="0 0 24 24"><path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></span>
                <div><h3>We buy your car</h3><p className="muted" style={{"marginTop": "8px"}}>Almost any condition. Quick offer, fast payment.</p></div>
              </Link>
            </div>
          </div>
        </section>

  
        <section className="sec" style={{"paddingTop": "0"}} aria-labelledby="h-how">
          <div className="wrap">
            <div className="head center">
              <span className="kicker rv"><i></i>How it works</span>
              <h2 id="h-how" className="rv">Three steps. <span className="serif">Zero</span> runaround.</h2>
            </div>
            <div className="bento">
              <div className="tile lift c4 rv">
                <span className="step-n">01</span>
                <div className="step-vis"><div className="mini-cal" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b></b><b className="on"></b><b></b><b></b><b></b><b></b></div></div>
                <h3>Book online in a minute</h3>
                <p className="muted" style={{"marginTop": "8px"}}>Pick a time that suits you. The confirmation lands in your inbox.</p>
              </div>
              <div className="tile lift c4 rv">
                <span className="step-n">02</span>
                <div className="step-vis"><div className="progress" aria-hidden="true"><div className="bar"><i></i></div><div className="bar"><i></i></div><div className="bar"><i></i></div></div></div>
                <h3>We diagnose &amp; explain</h3>
                <p className="muted" style={{"marginTop": "8px"}}>You hear what the car needs and what it costs. Nothing extra.</p>
              </div>
              <div className="tile lift c4 rv">
                <span className="step-n">03</span>
                <div className="step-vis"><div className="keys" aria-hidden="true"><span><svg viewBox="0 0 24 24"><path d="M9 11l3 3 8-8"/></svg></span><span><svg viewBox="0 0 24 24"><circle cx="8" cy="15" r="4"/><path d="M10.8 12.2L20 3M17 6l2 2M15 8l2 2"/></svg></span><span><svg viewBox="0 0 24 24"><path d="M3 17h2m4 0h6m4 0h2v-5l-3-5H8l-3 5H3z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg></span></div></div>
                <h3>Tested, then handed back</h3>
                <p className="muted" style={{"marginTop": "8px"}}>Fast turnaround with stocked parts and direct U.S. suppliers.</p>
              </div>
            </div>
          </div>
        </section>

  
        <section className="sec" style={{"paddingTop": "0"}} aria-labelledby="h-sell">
          <div className="wrap">
            <div className="bento">
              <div className="tile dark c7 spot rv" style={{"padding": "clamp(28px,4vw,56px)"}}>
                <span className="tag dk">We buy cars</span>
                <h2 id="h-sell" style={{"marginTop": "24px", "color": "#fff"}}>Leaving on PCS? <span className="serif" style={{"color": "var(--orange)"}}>Fast. Fair. Simple.</span></h2>
                <p className="muted" style={{"marginTop": "20px", "maxWidth": "46ch", "fontSize": "18px"}}>Tell us about your U.S.-spec car, truck, SUV or minivan. Running, damaged or unwanted, we'll make you an offer and take care of the paperwork, deregistration and towing.</p>
                <form className="offer" style={{"marginTop": "36px", "display": "grid", "gap": "14px"}} data-toast-submit="Offer request ready to send. Prototype only.">
                  <div className="form-grid">
                    <div className="field"><label htmlFor="o-make">Make</label>
                      <select id="o-make" className="input"><option>Ford</option><option>Chevrolet</option><option>Jeep</option><option>Dodge</option><option>RAM</option><option>GMC</option><option>Other</option></select></div>
                    <div className="field"><label htmlFor="o-year">Year</label><input id="o-year" className="input" inputMode="numeric" placeholder="2018" /></div>
                  </div>
                  <div className="field"><span style={{"fontSize": "13px", "fontWeight": "500", "color": "#c9ccd3"}}>Condition</span>
                    <div className="seg" role="group" aria-label="Condition"><button type="button" className="on">Runs great</button><button type="button">Needs work</button><button type="button">Damaged</button></div></div>
                  <button className="btn btn-orange" style={{"marginTop": "8px"}} type="submit">Get my free offer <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></button>
                </form>
              </div>
              <div className="c5" style={{"display": "grid", "gap": "16px", "gridTemplateRows": "1.3fr 1fr"}}>
                <div className="tile photo rv" style={{"minHeight": "300px"}}>
                  <img src="https://images.unsplash.com/photo-1730514785075-b065c757b653?auto=format&fit=crop&w=1200&q=75" alt="A tow truck carrying a car on a flatbed" loading="lazy" />
                  <div className="pblur"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                  <div className="over"><h3>Can't drive it? We tow it.</h3></div>
                </div>
                <div className="bento" style={{"gridTemplateColumns": "1fr 1fr", "gap": "16px"}}>
                  <div className="tile or rv" style={{"display": "grid", "alignContent": "space-between", "gap": "24px"}}>
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h8l-1 8 10-12h-8z"/></svg>
                    <div><b style={{"fontSize": "20px", "letterSpacing": "-.03em"}}>Quick offer</b><p style={{"opacity": ".85", "fontSize": "14px", "marginTop": "4px"}}>and fast payment</p></div>
                  </div>
                  <div className="tile sk rv" style={{"display": "grid", "alignContent": "space-between", "gap": "24px"}}>
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0b6b93" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/></svg>
                    <div><b style={{"fontSize": "20px", "letterSpacing": "-.03em"}}>Paperwork</b><p className="muted" style={{"fontSize": "14px", "marginTop": "4px"}}>done for you</p></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

  
        <section className="sec" style={{"paddingTop": "0"}} aria-labelledby="h-rev">
          <div className="wrap">
            <div className="head split">
              <div style={{"display": "grid", "gap": "22px"}}>
                <span className="kicker rv"><i></i>Community</span>
                <h2 id="h-rev" className="rv">Trusted by the people who <span className="serif">serve.</span></h2>
              </div>
              <div className="rv" style={{"display": "flex", "gap": "10px", "justifyContent": "flex-end", "flexWrap": "wrap"}}><Link className="btn btn-ghost" href="/reviews">All reviews</Link><a className="btn btn-ink" href="https://www.google.com/search?q=Military+Car+Service+Weil+im+Sch%C3%B6nbuch" target="_blank" rel="noopener noreferrer">Read on Google</a></div>
            </div>
            <div className="bento">
              <div className="tile review c5 r2 rv" style={{"padding": "clamp(28px,3.4vw,48px)"}}>
                <span className="tag sd sample">Sample review</span>
                <div className="stars"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg></div>
                <q style={{"fontSize": "clamp(22px,2vw,30px)"}}>"Our Tahoe threw a code two weeks before PCS. Dom had the part from the States in days and walked me through every line on the bill."</q>
                <div className="who"><span className="av" style={{"background": "#2f5bff"}}>JM</span><div><b>Placeholder name</b><small>Replace with a real Google review</small></div></div>
              </div>
              <div className="tile photo c7 rv" style={{"minHeight": "300px"}}>
                <img src="https://images.unsplash.com/photo-1711386689622-1cda23e10217?auto=format&fit=crop&w=1400&q=75" alt="A mechanic working under a red car in the garage" loading="lazy" />
                <div className="pblur"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                <div className="over" style={{"display": "flex", "justifyContent": "space-between", "alignItems": "end", "gap": "16px", "flexWrap": "wrap"}}>
                  <div><span className="big-num" style={{"fontSize": "64px"}}>#1</span><p style={{"opacity": ".85"}}>Voted best auto repair shop in Stuttgart, 2021</p></div>
                </div>
              </div>
              <div className="tile review sg c4 rv">
                <span className="tag sd sample">Sample</span>
                <q>"Sold our minivan the week we left. Offer, payment, deregistration, done."</q>
                <div className="who"><span className="av" style={{"background": "#1f6b45"}}>AR</span><div><b>Placeholder name</b><small>Army family</small></div></div>
              </div>
              <div className="tile review c3 rv" style={{"display": "grid", "alignContent": "space-between", "gap": "20px"}}>
                <span className="tag or">Guarantee</span>
                <div><div className="big-num">100%</div><p className="muted" style={{"marginTop": "8px"}}>Satisfaction guaranteed</p></div>
              </div>
            </div>
          </div>
        </section>

  
        <section className="sec" style={{"paddingTop": "0"}} aria-labelledby="h-dom">
          <div className="wrap">
            <div className="bento">
              <div className="tile photo c5 r2 rv" style={{"minHeight": "560px"}}>
                <img src="https://images.unsplash.com/photo-1676018366904-c083ed678e60?auto=format&fit=crop&w=1200&q=80" alt="A mechanic at work in a garage" loading="lazy" />
                <div className="pblur"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                <div className="over"><span className="tag dk">Owner</span><h3 style={{"marginTop": "12px", "fontSize": "32px"}}>Dom</h3><p style={{"opacity": ".85"}}>Certified mechanic</p></div>
              </div>
              <div className="tile c7 rv" style={{"padding": "clamp(28px,4vw,56px)"}}>
                <span className="kicker"><i></i>Meet the owner</span>
                <h2 id="h-dom" style={{"marginTop": "22px"}}>American owned. <span className="serif">Military</span> raised.</h2>
                <p className="lead" style={{"marginTop": "22px"}}>Dom grew up a military brat in Hanau, worked for the AAFES Auto Exchange and in Exchange new-car sales, then opened his own shop for the community he grew up in.</p>
                <Link className="btn btn-ghost" style={{"marginTop": "32px"}} href="/about">Our story <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></Link>
              </div>
              <div className="tile sd c3 rv"><span className="mono muted" style={{"fontSize": "13px"}}>2008</span><h3 style={{"marginTop": "28px"}}>Founded in Germany</h3></div>
              <div className="tile bl c4 rv"><span className="mono muted" style={{"fontSize": "13px"}}>2020</span><h3 style={{"marginTop": "28px"}}>New home near Stuttgart</h3></div>
            </div>
          </div>
        </section>

  
        <section className="sec" style={{"paddingTop": "0"}} aria-labelledby="h-visit">
          <div className="wrap">
            <div className="bento">
              <div className="tile c5 rv" style={{"display": "grid", "alignContent": "space-between", "gap": "40px", "padding": "clamp(28px,3.6vw,48px)"}}>
                <div>
                  <span className="kicker"><i></i>Visit the shop</span>
                  <h2 id="h-visit" style={{"marginTop": "22px", "fontSize": "clamp(34px,3.6vw,52px)"}}>Karl-Benz-Str. 17<br /><span className="serif">Weil im Schönbuch</span></h2>
                  <p className="muted" style={{"marginTop": "16px"}}>The entrance is across from the car wash.</p>
                </div>
                <div>
                  <a className="list-row" href="tel:+4971575377196"><span className="muted">Front desk</span><b>07157 5377196</b></a>
                  <a className="list-row" href="https://wa.me/491717325983"><span className="muted">WhatsApp</span><b>+49 171 7325983</b></a>
                  <a className="list-row" href="mailto:appointments@militarycarservice.com"><span className="muted">Email</span><b style={{"fontSize": "14px"}}>appointments@militarycarservice.com</b></a>
                </div>
              </div>
              <div className="map c7 rv" style={{"minHeight": "480px"}}>
                <iframe title="Map of Military Car Service" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Karl-Benz-Str.+17,+71093+Weil+im+Sch%C3%B6nbuch&z=14&output=embed"></iframe>
                <div className="pin" aria-hidden="true"><span><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg></span></div>
                <a className="btn btn-ink btn-sm" style={{"position": "absolute", "right": "20px", "bottom": "20px", "zIndex": "3"}} target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=Karl-Benz-Str.%2017%2C%2071093%20Weil%20im%20Sch%C3%B6nbuch">Get directions</a>
              </div>
            </div>
          </div>
        </section>

        <section className="sec" style={{"paddingTop": "0"}}>
          <div className="wrap">
            <div className="cta rv">
              <img src="https://images.unsplash.com/photo-1758218921603-9266eee9c4e8?auto=format&fit=crop&w=2000&q=80" alt="" loading="lazy" />
              <div style={{"display": "grid", "gap": "28px", "justifyItems": "center"}}>
                <span className="tag dk">Book online · Confirmation by email</span>
                <h2>Back on the road, <span className="serif">sooner.</span></h2>
                <div style={{"display": "flex", "gap": "10px", "flexWrap": "wrap", "justifyContent": "center"}}>
                  <Link className="btn btn-orange" href="/book">Book a service <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg></Link>
                  <a className="btn btn-ghost" href="tel:+4971575377196">Call the shop</a>
                </div>
              </div>
            </div>
          </div>
        </section>
    </>
  );
}
