// Decorative line-art. All of it is aria-hidden (purely visual).

export function Sprig({ className = "" }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 120 40" fill="none" stroke="currentColor"
         strokeWidth="1" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M4 20 C30 12, 90 12, 116 20" />
      <path d="M26 16 C20 6, 28 3, 34 8 C36 12, 31 16, 26 16Z" />
      <path d="M26 17 C20 28, 28 33, 34 28 C36 24, 31 18, 26 17Z" />
      <path d="M52 14 C47 4, 55 1, 60 6 C62 10, 57 14, 52 14Z" />
      <path d="M52 15 C47 27, 55 32, 60 27 C62 23, 57 16, 52 15Z" />
      <path d="M78 15 C73 6, 81 3, 86 8 C88 12, 83 15, 78 15Z" />
      <path d="M78 16 C73 26, 81 31, 86 26 C88 22, 83 17, 78 16Z" />
      <circle cx="60" cy="20" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GoldDivider() {
  return (
    <div className="gold-divider" aria-hidden="true">
      <span />
      <i />
      <span />
    </div>
  );
}

export function CornerFlourish({ className = "" }) {
  return (
    <svg className={`corner ${className}`} viewBox="0 0 60 60" fill="none" stroke="currentColor"
         strokeWidth="1" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M4 56 C4 28, 28 4, 56 4" />
      <path d="M4 40 C4 24, 18 10, 34 4" />
      <path d="M12 20 C6 14, 10 8, 16 10 C18 14, 16 18, 12 20Z" />
      <path d="M24 12 C20 6, 26 2, 30 5 C31 9, 28 12, 24 12Z" />
      <circle cx="4" cy="56" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}
