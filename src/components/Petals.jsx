// Decorative falling flowers, petals and hearts. Purely visual (aria-hidden).
const ITEMS = [
  { left: 4,  size: 22, dur: 16, delay: 0,   kind: "flower", tone: "gold" },
  { left: 13, size: 14, dur: 12, delay: 3,   kind: "heart",  tone: "gold" },
  { left: 22, size: 18, dur: 18, delay: 7,   kind: "petal",  tone: "sage" },
  { left: 31, size: 24, dur: 15, delay: 1.5, kind: "flower", tone: "sage" },
  { left: 40, size: 13, dur: 11, delay: 5,   kind: "heart",  tone: "gold" },
  { left: 49, size: 17, dur: 17, delay: 9,   kind: "petal",  tone: "gold" },
  { left: 58, size: 22, dur: 14, delay: 2.5, kind: "flower", tone: "gold" },
  { left: 67, size: 15, dur: 13, delay: 6,   kind: "heart",  tone: "sage" },
  { left: 75, size: 19, dur: 19, delay: 10,  kind: "petal",  tone: "sage" },
  { left: 83, size: 24, dur: 16, delay: 4,   kind: "flower", tone: "gold" },
  { left: 91, size: 13, dur: 12, delay: 8,   kind: "heart",  tone: "gold" },
  { left: 96, size: 17, dur: 15, delay: 11,  kind: "petal",  tone: "gold" },
];

function Shape({ kind }) {
  if (kind === "heart") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21s-8-5.4-8-11.2C4 6.6 6.2 5 8.4 5c1.5 0 2.9.8 3.6 2 .7-1.2 2.1-2 3.6-2C17.8 5 20 6.6 20 9.8 20 15.6 12 21 12 21z" />
      </svg>
    );
  }
  if (kind === "petal") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6 7 5 14 12 22c7-8 6-15 0-20z" />
      </svg>
    );
  }
  // flower: five rotated petals around a centre
  return (
    <svg viewBox="0 0 48 48" fill="currentColor">
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse key={deg} cx="24" cy="12" rx="6.5" ry="11" transform={`rotate(${deg} 24 24)`} opacity="0.75" />
      ))}
      <circle cx="24" cy="24" r="4.5" opacity="1" />
    </svg>
  );
}

export default function Petals() {
  return (
    <div className="petals" aria-hidden="true">
      {ITEMS.map((p, i) => (
        <span
          key={i}
          className={`petal petal-${p.tone}`}
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.dur}s`,
            animationDelay: `-${p.delay}s`,
          }}
        >
          <i style={{ animationDuration: `${3 + (i % 4)}s` }}>
            <Shape kind={p.kind} />
          </i>
        </span>
      ))}
    </div>
  );
}