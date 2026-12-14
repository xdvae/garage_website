"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/**
 * Site-wide micro-interactions, wired by delegation so pages can stay server components:
 * scroll state, cursor spotlight on `.spot`, segmented controls, single-choice pickers,
 * toggles, the multi-step wizard, `data-toast` buttons and forms, and reveal-on-scroll.
 */
export default function Interactions() {
  const pathname = usePathname();
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const show = (msg: string) => {
      setToast(msg);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setToast(null), 3200);
    };

    const onScroll = () => document.body.classList.toggle("scrolled", window.scrollY > 40);

    const onMove = (e: PointerEvent) => {
      const t = (e.target as Element)?.closest?.<HTMLElement>(".spot");
      if (!t) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--x", `${e.clientX - r.left}px`);
      t.style.setProperty("--y", `${e.clientY - r.top}px`);
    };

    const onClick = (e: MouseEvent) => {
      const el = e.target as Element;
      const btn = el.closest<HTMLButtonElement>("button");

      const seg = btn?.closest(".seg, .pick[data-single]");
      if (btn && seg) seg.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b === btn));

      if (btn?.classList.contains("toggle")) {
        const on = btn.classList.toggle("on");
        btn.setAttribute("aria-pressed", String(on));
      }

      const step = el.closest<HTMLElement>("[data-next],[data-prev]");
      if (step) {
        const wiz = step.closest(".wizard");
        if (wiz) {
          const steps = [...wiz.querySelectorAll<HTMLElement>(".wstep")];
          const cur = steps.findIndex((s) => s.classList.contains("on"));
          const next = Math.max(0, Math.min(steps.length - 1, cur + (step.hasAttribute("data-next") ? 1 : -1)));
          steps.forEach((s, i) => s.classList.toggle("on", i === next));
          wiz.querySelectorAll(".wizard-steps span").forEach((b, i) => b.classList.toggle("done", i <= next));
        }
      }

      const t = el.closest<HTMLElement>("[data-toast]");
      if (t) show(t.dataset.toast!);
    };

    const onSubmit = (e: SubmitEvent) => {
      const f = e.target as HTMLFormElement;
      if (f.dataset.toastSubmit) {
        e.preventDefault();
        show(f.dataset.toastSubmit);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointermove", onMove);
    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit);
    };
  }, []);

  // Reveal-on-scroll, re-armed on every route change.
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(".rv:not(.in)")];
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 80}ms`;
      io.observe(el);
    });
    window.scrollTo({ top: 0 });
    return () => io.disconnect();
  }, [pathname]);

  return (
    <>
      <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">
        <i>
          <svg viewBox="0 0 12 12"><path d="M2.5 6.5l2.5 2.5 4.5-5" /></svg>
        </i>
        <span>{toast}</span>
      </div>
      <span className="demo">Prototype</span>
    </>
  );
}
