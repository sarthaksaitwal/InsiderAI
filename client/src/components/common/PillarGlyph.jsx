/**
 * One small diagram per pillar, drawn as a single SVG language
 * (1.5px strokes, round joins) so the four read as a family.
 */
const glyphs = {
  research: (
    <>
      <path d="M10 34 L22 14 L38 22 L30 38 Z M22 14 L30 38 M10 34 L38 22" />
      <circle cx="10" cy="34" r="3.2" fill="currentColor" />
      <circle cx="22" cy="14" r="3.2" fill="currentColor" />
      <circle cx="38" cy="22" r="3.2" fill="currentColor" />
      <circle cx="30" cy="38" r="3.2" fill="currentColor" />
    </>
  ),
  consultancy: (
    <>
      <circle cx="24" cy="24" r="16" />
      <path d="M12 36 L35 13" />
      <path d="M27 13 H35 V21" />
      <path d="M12 36 Q14 22 26 18" strokeDasharray="2 3.5" />
      <path d="M12 36 Q26 34 30 22" strokeDasharray="2 3.5" />
    </>
  ),
  saas: (
    <>
      <rect x="14" y="8" width="26" height="18" rx="3" />
      <rect x="11" y="15" width="26" height="18" rx="3" fill="var(--color-bg)" />
      <rect x="8" y="22" width="26" height="18" rx="3" fill="var(--color-bg)" />
      <path d="M8 28 H34" />
    </>
  ),
  content: (
    <>
      <circle cx="12" cy="36" r="3.2" fill="currentColor" />
      <path d="M12 26 A10 10 0 0 1 22 36" />
      <path d="M12 18 A18 18 0 0 1 30 36" />
      <path d="M12 10 A26 26 0 0 1 38 36" />
    </>
  ),
};

export default function PillarGlyph({ id, size = 48, className, style }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      style={style}
    >
      {glyphs[id]}
    </svg>
  );
}
