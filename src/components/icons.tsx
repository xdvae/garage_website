export function Star(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M12 3l2.6 5.5 6 .6-4.5 4.1 1.3 6L12 16.1 6.6 19.2l1.3-6-4.5-4.1 6-.6z" />
    </svg>
  );
}

export function ArrowRight() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

export function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => <Star key={i} />)}
    </div>
  );
}

export function ProgressiveBlur({ light, style }: { light?: boolean; style?: React.CSSProperties }) {
  return (
    <div className={`pblur${light ? " light" : ""}`} style={style} aria-hidden="true">
      <i /><i /><i /><i /><i /><i /><i />
    </div>
  );
}
