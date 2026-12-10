import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

// Full-screen viewer for the invitation card image.
export default function CardViewer({ src, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // stop the page scrolling behind

    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [onClose]);

  return createPortal(
    <div
      className="card-viewer"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding invitation card"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <button ref={closeRef} type="button" className="card-viewer-close" onClick={onClose} aria-label="Close invitation card">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div className="card-viewer-body" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <img src={src} alt="Arsha and Harun wedding invitation card" className="card-viewer-img" />
        <a className="btn btn-solid card-viewer-download" href={src} download="Arsha-Harun-Wedding-Invitation.jpg">
          Download card
        </a>
      </div>
    </div>,
    document.body
  );
}