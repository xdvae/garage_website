import type { Metadata } from "next";
import { sampleReviews } from "@/lib/data";
import { Stars } from "@/components/icons";

export const metadata: Metadata = { title: 'Reviews', description: 'What the U.S. military community says about Military Car Service.' };

export default function Page() {
  return (
    <>
        <div className="hero">
          <div className="wrap">
            <div className="head center" style={{"marginBottom": "64px"}}>
              <span className="kicker"><i></i>Testimonials</span>
              <h1 style={{"fontSize": "clamp(48px,6.4vw,96px)"}}>Word travels fast <span className="serif" style={{"color": "var(--orange)"}}>on base.</span></h1>
              <p className="lead">Voted best auto repair shop by the U.S. military community in Stuttgart. These cards are layout samples; swap in real Google reviews.</p>
              <a className="btn btn-ink" href="https://www.google.com/search?q=Military+Car+Service+Weil+im+Sch%C3%B6nbuch" target="_blank" rel="noopener noreferrer">See real reviews on Google</a>
            </div>
            <div className="bento">
        {sampleReviews.map((r) => (
          <div key={r.initials} className={`tile review lift ${r.tone} ${r.span} rv`} style={{ minHeight: 260 }}>
            <span className={`tag ${r.tone === "dark" ? "dk" : "sd"} sample`}>Sample</span>
            <Stars />
            <q>&ldquo;{r.q}&rdquo;</q>
            <div className="who">
              <span className="av" style={{ background: r.av }}>{r.initials}</span>
              <div><b>Placeholder name</b><small>{r.role}</small></div>
            </div>
          </div>
        ))}
      </div>
          </div>
        </div>
    </>
  );
}
