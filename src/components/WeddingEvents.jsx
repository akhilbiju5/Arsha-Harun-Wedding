import weddingDetails from "../config/weddingDetails.js";
import { formatTime, parseDateParts } from "../config/dateUtils.js";
import EventCard from "./EventCard.jsx";
import Reveal from "./Reveal.jsx";
import Petals from "./Petals.jsx";
import { GoldDivider } from "./Decor.jsx";

const musicIcon = (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 23V8l12-3v15" />
    <circle cx="9" cy="23" r="3" />
    <circle cx="21" cy="20" r="3" />
  </svg>
);

const glassesIcon = (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 5h8l-1 8a3 3 0 0 1-6 0z" />
    <path d="M11 16v8M8 26h6" />
    <path d="M17 5h8l-1 8a3 3 0 0 1-6 0z" />
    <path d="M21 16v8M18 26h6" />
  </svg>
);

const ringsIcon = (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="19" r="7" />
    <circle cx="20" cy="19" r="7" />
    <path d="M10 8l2-3 2 3-2 2z" />
  </svg>
);

export default function WeddingEvents() {
  const { sangeeth, reception, wedding } = weddingDetails.events;
  const s = parseDateParts(sangeeth.date);
  const r = parseDateParts(reception.date);
  const w = parseDateParts(wedding.date);

  return (
    <section className="section section-events" aria-labelledby="events-heading">
      <Petals />
      <div className="container container-wide">
        <Reveal>
          <p className="eyebrow">Save the dates</p>
          <h2 id="events-heading" className="section-title">Wedding Celebrations</h2>
          <GoldDivider />
        </Reveal>

        <div className="events-grid">
          {s && (
            <EventCard
              icon={musicIcon}
              title={sangeeth.title}
              weekday={s.weekday} day={s.day} month={s.month} year={s.year}
              timeLabel="Time"
              timeText={formatTime(sangeeth.time)}
              direction="left"
            />
          )}
          {r && (
            <EventCard
              icon={glassesIcon}
              title={reception.title}
              weekday={r.weekday} day={r.day} month={r.month} year={r.year}
              timeLabel="Time"
              timeText={`${formatTime(reception.start)} – ${formatTime(reception.end)}`}
              note="At Bride's  Residence"
              delay={100}
              direction="up"
            />
          )}
          {w && (
            <EventCard
              icon={ringsIcon}
              title={wedding.title}
              weekday={w.weekday} day={w.day} month={w.month} year={w.year}
              timeLabel="Muhurtham"
              timeText={`${formatTime(wedding.muhurthamStart)} – ${formatTime(wedding.muhurthamEnd)}`}
              note="The muhurtham is the auspicious window for the ceremony."
              delay={200}
              direction="right"
            />
          )}
        </div>
      </div>
    </section>
  );
}