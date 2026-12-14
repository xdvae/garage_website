import Link from "next/link";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="f-top">
          <div>
            <Link className="brand" href="/"><span className="brand-mark"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z"/></svg></span><span>Military Car Service<small>TheMechanicDom</small></span></Link>
            <p className="muted" style={{"marginTop": "20px", "maxWidth": "34ch"}}>Dedicated to keeping the U.S. Military Community on the road since 2008.</p>
            <div style={{"display": "flex", "gap": "8px", "marginTop": "20px"}}>
              <a className="btn btn-ghost btn-icon" href="https://www.facebook.com/Military-Car-Service-594773097614583" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{"width": "18px", "height": "18px"}}><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H6.5v3.5H9V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z"/></svg></a>
              <a className="btn btn-ghost btn-icon" href="https://www.instagram.com/dom_militarycarservice" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" style={{"width": "18px", "height": "18px"}}><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/></svg></a>
              <a className="btn btn-ghost btn-icon" href="https://wa.me/491717325983" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" style={{"width": "18px", "height": "18px"}}><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg></a>
            </div>
          </div>
          <div><h4>Services</h4><ul><li><Link href="/services">Repairs</Link></li><li><Link href="/services">Inspections</Link></li><li><Link href="/services">Towing</Link></li><li><Link href="/sell">Sell your car</Link></li></ul></div>
          <div><h4>Company</h4><ul><li><Link href="/about">About</Link></li><li><Link href="/reviews">Reviews</Link></li><li><a href="https://www.militarycarservice.com/galerie" target="_blank" rel="noopener noreferrer">Gallery</a></li><li><a href="https://www.militarycarservice.com/jobs" target="_blank" rel="noopener noreferrer">Jobs</a></li></ul></div>
          <div><h4>Visit</h4><ul><li>Karl-Benz-Str. 17</li><li>71093 Weil im Schönbuch</li><li><a href="tel:+4971575377196">07157 5377196</a></li><li><a href="mailto:dom@militarycarservice.com">dom@militarycarservice.com</a></li></ul></div>
        </div>
        <div className="f-word" aria-hidden="true">Military <span className="serif">Car</span> Service</div>
        <div className="f-bot"><span>© 2026 Military Car Service</span><nav><a href="https://www.militarycarservice.com/impressumbebf9ab2" target="_blank" rel="noopener noreferrer">Legal information</a><a href="https://www.militarycarservice.com/newpage" target="_blank" rel="noopener noreferrer">Data protection</a><a href="https://www.militarycarservice.com/newpage8cdfb866" target="_blank" rel="noopener noreferrer">Terms</a></nav></div>
      </div>
    </footer>
  );
}
