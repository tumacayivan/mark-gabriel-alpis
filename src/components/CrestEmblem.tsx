// Original forged-iron crest: a faceted shield with an engraved "M" chevron.
// The shield takes `currentColor`; the inner engraving uses the accent (gold) token.
const CrestEmblem = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 100 100"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Outer shield */}
    <path
      d="M50 4 L88 18 L84 58 C80 76 66 88 50 96 C34 88 20 76 16 58 L12 18 Z"
      fill="currentColor"
    />
    {/* Bevelled inner plate */}
    <path
      d="M50 13 L79 24 L76 56 C73 70 62 80 50 86 C38 80 27 70 24 56 L21 24 Z"
      fill="hsl(var(--background))"
      opacity="0.82"
    />
    {/* Engraved "M" chevron */}
    <path
      d="M31 66 L31 34 L50 52 L69 34 L69 66"
      fill="none"
      stroke="hsl(var(--accent))"
      strokeWidth="6"
      strokeLinejoin="miter"
      strokeLinecap="square"
    />
    {/* Center rivet */}
    <circle cx="50" cy="74" r="3.5" fill="currentColor" />
  </svg>
);

export default CrestEmblem;
