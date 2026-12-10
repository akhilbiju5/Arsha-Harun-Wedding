import weddingDetails from "../config/weddingDetails.js";
import { formatLongDate } from "../config/dateUtils.js";
import { CornerFlourish } from "./Decor.jsx";

// stage: "closed" | "opening" | "revealing"  (the parent removes this screen afterwards)
export default function InvitationOpening({ stage, onOpen }) {
  const { brideName, groomName, events } = weddingDetails;
  const isClosed = stage === "closed";

  return (
    <div className={`opening stage-${stage}`}>
      <div className="opening-inner">
        <p className="opening-kicker">A special invitation for you</p>

        <div className="envelope" aria-hidden="true">
          <div className="env-back" />

          {/* The invitation card that slides out */}
          <div className="env-card">
            <CornerFlourish className="corner-tl" />
            <CornerFlourish className="corner-br" />
            <span className="card-script">You are invited</span>
            <span className="card-names">
              {brideName} <em>&amp;</em> {groomName}
            </span>
            <span className="card-line">to celebrate our wedding </span>
            <span className="card-line">on</span>
            <span className="card-date">{formatLongDate(events.wedding.date)}</span>
          </div>

          <div className="env-front" />

          <div className="env-flap">
            <div className="flap-face flap-outer" />
            <div className="flap-face flap-inner" />
          </div>
          <div className="env-seal" />
        </div>

        <button type="button" className="open-btn" onClick={onOpen} disabled={!isClosed}>
          Open Invitation
        </button>
        <p className="opening-hint">Tap the button to open</p>
        <p className="opening-love">With love, from both our families.</p>
      </div>
    </div>
  );
}