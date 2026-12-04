import Reveal from "./Reveal.jsx";

// A single event panel. `icon` is a small decorative SVG.
export default function EventCard({ icon, title, weekday, day, month, year, timeLabel, timeText, note, delay, direction = "left" }) {
  return (
       <Reveal as="article" className={`event-card from-${direction}`} delay={delay} repeat>
      <div className="event-icon" aria-hidden="true">{icon}</div>
      <h3 className="event-title">{title}</h3>

      <p className="event-date">
        <span className="event-day">{day}</span>
        <span className="event-month">{month} {year}</span>
        <span className="event-weekday">{weekday}</span>
      </p>

      <div className="event-time">
        <span className="event-time-label">{timeLabel}</span>
        <span className="event-time-value">{timeText}</span>
      </div>
      {note && <p className="event-note">{note}</p>}
    </Reveal>
  );
}