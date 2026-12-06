import { useEffect, useRef, useState } from "react";
import { galleryPhotos } from "../config/assets.js";
import { prefersReducedMotion } from "../config/dateUtils.js";
import Reveal from "./Reveal.jsx";
import { GoldDivider } from "./Decor.jsx";
import Petals from "./Petals.jsx";
const SLIDE_MS = 6000;

export default function Gallery() {
  const photos = galleryPhotos;
  const count = photos.length;
  const reduced = prefersReducedMotion();

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(!reduced);
  const [hovering, setHovering] = useState(false);
  const touchStartX = useRef(null);

  const go = (i) => setIndex(((i % count) + count) % count);

  // auto-advance; the timer restarts whenever the slide changes
  useEffect(() => {
    if (count < 2 || !playing || hovering) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % count), SLIDE_MS);
    return () => clearTimeout(id);
  }, [index, playing, hovering, count]);

  const onTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    touchStartX.current = null;
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(index + 1);
    if (e.key === "ArrowLeft") go(index - 1);
  };

  return (
    <section className="section section-gallery" aria-labelledby="gallery-heading">
        <Petals/>
      <Reveal className="container">
        <p className="eyebrow">Our moments</p>
        <h2 id="gallery-heading" className="section-title">A glimpse of our journey</h2>
        <GoldDivider />

        <div
          className="slideshow"
          role="group"
          aria-roledescription="carousel"
          aria-label="Photo gallery"
          tabIndex={0}
          onKeyDown={onKeyDown}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="slides" aria-live={playing ? "off" : "polite"}>
            {count === 0 && (
              <div className="slide is-active slide-empty">
                <span>Gallery photos coming soon</span>
                <small>Add images to <code>src/assets/gallery</code></small>
              </div>
            )}
            {photos.map((src, i) => (
              <div
                key={src}
                className={`slide ${i === index ? "is-active" : ""}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                aria-hidden={i !== index}
              >
                <img src={src} alt={`Wedding gallery photo ${i + 1}`} loading={i === 0 ? "eager" : "lazy"} draggable="false" />
              </div>
            ))}
          </div>

          {count > 1 && (
            <>
              <button type="button" className="slide-btn slide-prev" onClick={() => go(index - 1)} aria-label="Previous photo">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              <button type="button" className="slide-btn slide-next" onClick={() => go(index + 1)} aria-label="Next photo">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
              <button
                type="button"
                className="slide-btn slide-play"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slideshow" : "Play slideshow"}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="7" y="5" width="3.5" height="14" rx="1" /><rect x="13.5" y="5" width="3.5" height="14" rx="1" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>
                )}
              </button>
              <span className="slide-count" aria-hidden="true">{index + 1} / {count}</span>
            </>
          )}
        </div>

        {count > 1 && (
          <div className="slide-dots">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                className={`dot ${i === index ? "is-active" : ""}`}
                onClick={() => go(i)}
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
              />
            ))}
          </div>
        )}
      </Reveal>
    </section>
  );
}