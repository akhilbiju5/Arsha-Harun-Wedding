import weddingDetails from "../config/weddingDetails.js";
import Petals from "./Petals.jsx";
import Reveal from "./Reveal.jsx";

export default function VenueSection() {
  const { venueName, venueAddressLines, venueMapQuery, venueMapsUrl } = weddingDetails;
  const q = encodeURIComponent(venueMapQuery);

  const embedUrl = `https://maps.google.com/maps?q=${q}&z=15&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  const openUrl = venueMapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;

  return (
    <section className="section section-venue" aria-labelledby="venue-heading">
      <Petals />
      <Reveal className="container venue-layout">
        <div className="venue-info">
          <p className="eyebrow">Venue</p>
          <h2 id="venue-heading" className="venue-title">{venueName}</h2>

          <address className="venue-address">
            {venueAddressLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>

          <p className="venue-welcome">
            We would be delighted to have you with us on our special day.
          </p>

          <div className="venue-buttons">
            <a className="btn btn-solid" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              Get directions
            </a>
            <a className="btn btn-outline" href={openUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          </div>
        </div>

        <div className="venue-map">
          <iframe
            title={`Map showing ${venueName}`}
            src={embedUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </Reveal>
    </section>
  );
}