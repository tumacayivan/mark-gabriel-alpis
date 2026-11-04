// Classic Spider-Man chest-emblem silhouette. Inherits `currentColor`.
const SpiderEmblem = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Body */}
    <ellipse cx="50" cy="50" rx="7" ry="12" />
    {/* Head */}
    <circle cx="50" cy="34" r="5.5" />
    {/* Upper legs */}
    <path d="M46 42 C34 34 24 30 14 20" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    <path d="M54 42 C66 34 76 30 86 20" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    {/* Mid-upper legs */}
    <path d="M45 48 C32 46 22 46 10 40" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    <path d="M55 48 C68 46 78 46 90 40" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    {/* Mid-lower legs */}
    <path d="M45 54 C32 56 22 58 11 64" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    <path d="M55 54 C68 56 78 58 89 64" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    {/* Lower legs */}
    <path d="M46 60 C34 66 26 72 16 84" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
    <path d="M54 60 C66 66 74 72 84 84" stroke="currentColor" strokeWidth="3.2" fill="none" strokeLinecap="round" />
  </svg>
);

export default SpiderEmblem;
