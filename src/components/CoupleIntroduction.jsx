import weddingDetails from "../config/weddingDetails.js";
import Reveal from "./Reveal.jsx";
import { Sprig } from "./Decor.jsx";
import Petals from "./Petals.jsx";

export default function CoupleIntroduction() {
  const { brideName, groomName, couplePhoto } = weddingDetails;

  return (
    <section className="section section-couple" aria-labelledby="couple-heading">
        <Petals />
      <Reveal className="container">
        <Sprig className="sprig-top" />
        <p className="eyebrow">Together with our families</p>
        <h1 id="couple-heading" className="display-title">We’re getting married</h1>

        <figure className="couple">
          <div className="couple-frame">
            {couplePhoto ? (
              <img src={couplePhoto} alt={`${brideName} and ${groomName} together`} loading="eager" />
            ) : (
              <div className="portrait-placeholder" role="img" aria-label="Couple photograph coming soon">
                <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                  <circle cx="22" cy="18" r="7" />
                  <path d="M8 42 C8 32, 14 28, 22 28 C30 28, 36 32, 36 42" />
                  <circle cx="44" cy="18" r="7" />
                  <path d="M30 42 C30 32, 36 28, 44 28 C52 28, 58 32, 58 42" />
                </svg>
                <span>Couple photo coming soon</span>
              </div>
            )}
          </div>
          <figcaption className="couple-names">
            <span className="couple-person">
              <span className="portrait-role">The Bride</span>
              <span className="portrait-name">{brideName}</span>
            </span>
            <span className="amp" aria-hidden="true">&amp;</span>
            <span className="couple-person">
              <span className="portrait-role">The Groom</span>
              <span className="portrait-name">{groomName}</span>
            </span>
          </figcaption>
        </figure>

        <p className="lead">
          We joyfully invite you to share in the beginning of our new life together.
        </p>
      </Reveal>
    </section>
  );
}