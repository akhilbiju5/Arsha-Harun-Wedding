import weddingDetails from "../config/weddingDetails.js";
import { formatLongDate } from "../config/dateUtils.js";
import Reveal from "./Reveal.jsx";
import { Sprig } from "./Decor.jsx";

const HEARTS = [8, 22, 38, 54, 70, 86]; // left positions (%)

export default function InvitationFooter() {
  const { brideName, groomName, events, yearConfirmed, year } = weddingDetails;

  return (
    <footer className="section section-footer">
      {/* floating hearts, decorative only */}
      <div className="hearts" aria-hidden="true">
        {HEARTS.map((left, i) => (
          <span key={left} style={{ left: `${left}%`, animationDelay: `${i * 1.3}s` }}>♥</span>
        ))}
      </div>

      {/* repeat: plays again every time you scroll back to it */}
      <Reveal className="container footer-anim" repeat>
        <Sprig className="sprig-top footer-sprig" />

        <p className="closing-message">
          Your presence is the greatest gift. We look forward to celebrating this special day with you.
        </p>

        <p className="footer-names">
          <span className="fn fn-bride">{brideName}</span>
          <span className="fn fn-amp" aria-hidden="true"> &amp; </span>
          <span className="sr-only"> and </span>
          <span className="fn fn-groom">{groomName}</span>
        </p>

        <p className="footer-save">Save the date</p>
        <p className="footer-date">{formatLongDate(events.wedding.date)}</p>

        {/* {!yearConfirmed && (
          <p className="draft-note">Draft preview · the year ({year}) is pending confirmation</p>
        )} */}
      </Reveal>
    </footer>
  );
}