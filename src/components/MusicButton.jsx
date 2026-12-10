export default function MusicButton({ playing, onToggle }) {
  return (
    <button
      type="button"
      className={`music-btn ${playing ? "is-playing" : ""}`}
      onClick={onToggle}
      aria-label={playing ? "Mute background music" : "Play background music"}
      aria-pressed={playing}
    >
      {playing ? (
        <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5L6 9H3v6h3l5 4z" />
          <path d="M16 9l5 6M21 9l-5 6" />
        </svg>
      )}
    </button>
  );
}