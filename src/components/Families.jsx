import { useCallback, useState } from "react";
import weddingDetails from "../config/weddingDetails.js";
import Reveal from "./Reveal.jsx";
import Petals from "./Petals.jsx";
import { GoldDivider } from "./Decor.jsx";
import CardViewer from "./CardViewer.jsx";

function FamilyColumn({ family }) {
  const telHref = family.phone ? `tel:+91${family.phone.replace(/\D/g, "")}` : null;
  return (
    <div className="family">
      <h3 className="family-title">{family.title}</h3>
      <p className="family-names">{family.names}</p>
      <address className="family-address">
        {family.addressLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </address>
      {telHref && (
        <a className="family-call" href={telHref}>Call {family.phone}</a>
      )}
    </div>
  );
}

export default function Families() {
  const { families, invitationCard } = weddingDetails;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <section className="section section-families" aria-labelledby="families-heading">
      <Petals />
      <Reveal className="container">
        <p className="eyebrow">With the blessings of</p>
        <h2 id="families-heading" className="section-title">
          our <em>families</em>
        </h2>
        <GoldDivider />

        <div className="families-grid">
          <FamilyColumn family={families.bride} />
          <FamilyColumn family={families.groom} />
        </div>

        {families.complimentsFrom && (
          <div className="compliments">
            <p className="compliments-label">Best compliments from</p>
            <p className="compliments-names">{families.complimentsFrom}</p>
          </div>
        )}

        {invitationCard && (
          <div className="card-button-wrap">
            <button type="button" className="btn btn-solid" onClick={() => setOpen(true)} aria-haspopup="dialog">
              View Invitation Card
            </button>
          </div>
        )}
        
      </Reveal>

      {open && invitationCard && <CardViewer src={invitationCard} onClose={close} />}
    </section>
  );
}