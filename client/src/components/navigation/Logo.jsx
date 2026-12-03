import { Link } from 'react-router-dom';

const dots = [
  { cx: 3, cy: 3, fill: 'var(--color-research)' },
  { cx: 13, cy: 3, fill: 'var(--color-consultancy)' },
  { cx: 3, cy: 13, fill: 'var(--color-saas)' },
  { cx: 13, cy: 13, fill: 'var(--color-content)' },
];

export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className}>
      {dots.map((d) => (
        <circle key={d.fill} cx={d.cx} cy={d.cy} r="2.4" fill={d.fill} />
      ))}
      <circle cx="8" cy="8" r="2.4" fill="var(--color-fg)" />
    </svg>
  );
}

export default function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="inline-flex min-h-11 items-center gap-2.5 rounded-md" aria-label="InsiderAI home">
      <LogoMark className="size-5" />
      <span className="font-display text-[1.3125rem] font-semibold tracking-[-0.03em]">insiderAI</span>
    </Link>
  );
}
