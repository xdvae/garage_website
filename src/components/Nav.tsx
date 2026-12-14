"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav } from "@/lib/data";
import { Star, ArrowRight } from "./icons";

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const linksRef = useRef<HTMLElement>(null);
  const [hl, setHl] = useState<{ left: number; width: number; on: boolean }>({ left: 0, width: 0, on: false });

  const moveTo = useCallback((el: HTMLElement | null | undefined) => {
    if (!el) return setHl((h) => ({ ...h, on: false }));
    setHl({ left: el.offsetLeft, width: el.offsetWidth, on: true });
  }, []);

  const active = useCallback(
    () => linksRef.current?.querySelector<HTMLElement>("a.on"),
    [],
  );

  useEffect(() => {
    setOpen(false);
    requestAnimationFrame(() => moveTo(active()));
  }, [pathname, moveTo, active]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <div className="nav-pill">
            <Link className="brand" href="/" aria-label="Military Car Service, home">
              <span className="brand-mark"><Star /></span>
              <span>Military Car Service<small>Weil im Schönbuch · DE</small></span>
            </Link>
            <nav className="links" aria-label="Main" ref={linksRef} onMouseLeave={() => moveTo(active())}>
              <span className="hl" style={{ left: hl.left, width: hl.width, opacity: hl.on ? 1 : 0 }} />
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className={pathname === n.href ? "on" : undefined}
                  aria-current={pathname === n.href ? "page" : undefined}
                  onMouseEnter={(e) => moveTo(e.currentTarget)}
                >
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="nav-r">
              <Link className="btn btn-ghost btn-sm" href="/admin">Admin</Link>
              <Link className="btn btn-ink btn-sm" href="/book">Book a service <ArrowRight /></Link>
              <button
                className="btn btn-ghost btn-icon menu-btn"
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="sheet"
                onClick={() => setOpen((o) => !o)}
              >
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" width="20" height="20">
                  {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 7h14M3 13h14" />}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className={`sheet${open ? " open" : ""}`} id="sheet" aria-hidden={!open}>
        <Link className="l" href="/">Home</Link>
        {nav.map((n) => (
          <Link key={n.href} className="l" href={n.href}>{n.label}</Link>
        ))}
        <Link className="l" href="/admin">Admin</Link>
        <Link className="btn btn-ink" href="/book">Book a service</Link>
      </div>
    </>
  );
}
