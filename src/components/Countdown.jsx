import { useEffect, useState } from "react";
import weddingDetails from "../config/weddingDetails.js";
import { getTargetDate } from "../config/dateUtils.js";
import Reveal from "./Reveal.jsx";
import Petals from "./Petals.jsx";

const pad = (n) => String(n).padStart(2, "0");

// Always computed from the real target timestamp, never by "subtracting 1 each second",
// so it stays correct even if the browser tab was asleep.
function getRemaining(target, now) {
  const diff = target.getTime() - now;
  if (diff <= 0) return null;
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function Unit({ value, label }) {
  return (
    <div className="count-unit">
      <span className="count-value" key={value}>{value}</span>
      <span className="count-label">{label}</span>
    </div>
  );
}

export default function Countdown() {
  const { events, utcOffset } = weddingDetails;
  const target = getTargetDate(events.wedding.date, events.wedding.muhurthamStart, utcOffset);
  const targetMs = target ? target.getTime() : null;

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (targetMs === null) return undefined;
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000); // one interval, cleaned up on unmount
    return () => clearInterval(id);
  }, [targetMs]);

  const remaining = target ? getRemaining(target, now) : null;

  return (
    <section className="section section-countdown" aria-labelledby="countdown-heading">
      <Petals />
      <Reveal className="container">
        <p className="eyebrow">Every moment counts</p>
        <h2 id="countdown-heading" className="section-title">The countdown to our forever</h2>

        {!target && <p className="count-message">The countdown will begin soon.</p>}

        {target && !remaining && <p className="count-message count-done">The day is here!</p>}

        {target && remaining && (
          <div className="count-grid" role="timer" aria-label="Time remaining until the wedding ceremony">
            <Unit value={pad(remaining.days)} label="Days" />
            <Unit value={pad(remaining.hours)} label="Hours" />
            <Unit value={pad(remaining.minutes)} label="Minutes" />
            <Unit value={pad(remaining.seconds)} label="Seconds" />
          </div>
        )}
      </Reveal>
    </section>
  );
}
