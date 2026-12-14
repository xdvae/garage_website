import type { Metadata } from "next";

export const metadata: Metadata = { title: 'About Dom', description: 'Military Car Service is American owned: founded in 2008, in Stuttgart since 2020, voted best repair shop in 2021.' };

export default function Page() {
  return (
    <>
        <div className="hero">
          <div className="wrap">
            <div className="head" style={{"marginBottom": "56px"}}>
              <span className="kicker"><i></i>Our story</span>
              <h1 style={{"fontSize": "clamp(48px,6.4vw,96px)"}}>From Hanau to <span className="serif" style={{"color": "var(--orange)"}}>Stuttgart.</span></h1>
              <p className="lead">An American who grew up on base, now keeping the community on the road.</p>
            </div>
            <div className="bento">
              <div className="tile photo c7 r2 rv" style={{"minHeight": "600px"}}><img src="https://images.unsplash.com/photo-1728474751252-9c085659f6ab?auto=format&fit=crop&w=1400&q=80" alt="A mechanic working on an engine" /><div className="pblur"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div className="over"><span className="tag dk">TheMechanicDom</span><h3 style={{"fontSize": "34px", "marginTop": "12px"}}>Dom, owner &amp; certified mechanic</h3></div></div>
              <div className="tile c5 rv"><p style={{"fontSize": "20px", "letterSpacing": "-.02em", "lineHeight": "1.5"}}>Dom grew up as a military brat in Hanau. He worked for the AAFES Auto Exchange and as an Exchange new-car sales professional before becoming a certified mechanic and opening a shop of his own.</p></div>
              <div className="tile dark c5 rv"><span className="tag dk">Our promise</span><p style={{"fontSize": "20px", "marginTop": "18px", "letterSpacing": "-.02em"}}>Honest service, quality repairs, fast turnaround and real care for the community.</p></div>
              <div className="tile sd c3 rv"><span className="mono muted">2008</span><h3 style={{"marginTop": "40px"}}>Founded, serving the U.S. military in Europe</h3></div>
              <div className="tile bl c3 rv"><span className="mono muted">2020</span><h3 style={{"marginTop": "40px"}}>Moved to Stuttgart in April</h3></div>
              <div className="tile or c3 rv"><span className="mono" style={{"opacity": ".8"}}>2021</span><h3 style={{"marginTop": "40px"}}>Voted Best Auto Repair Shop in Stuttgart</h3></div>
              <div className="tile sg c3 rv"><span className="mono muted">Today</span><h3 style={{"marginTop": "40px"}}>Weil im Schönbuch, weekly base trips</h3></div>
            </div>
          </div>
        </div>
        <section className="sec" style={{"paddingTop": "0"}}>
          <div className="wrap bento">
            <div className="tile c12 rv" style={{"display": "flex", "justifyContent": "space-between", "alignItems": "center", "gap": "24px", "flexWrap": "wrap", "padding": "clamp(28px,4vw,56px)"}}>
              <div><span className="kicker"><i></i>Jobs at MCS</span><h2 style={{"marginTop": "18px", "fontSize": "clamp(30px,3.6vw,48px)"}}>Want to work on <span className="serif">American</span> iron?</h2></div>
              <a className="btn btn-ink" href="https://www.militarycarservice.com/jobs" target="_blank" rel="noopener noreferrer">See open jobs</a>
            </div>
          </div>
        </section>
    </>
  );
}
