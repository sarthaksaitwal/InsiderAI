import { useMemo } from 'react';
import { articleCategoryById } from '../../content/taxonomy';
import { cn } from '../../utils/format';

function seededRandom(seedText) {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generated cover art: a constellation unique to each article, tinted by
 * category. Used until real cover images exist. Purely decorative.
 */
export default function ArticleCover({ slug, category, className }) {
  const color = articleCategoryById[category]?.color ?? 'var(--color-fg)';

  const { nodes, links } = useMemo(() => {
    const rand = seededRandom(slug);
    const pts = Array.from({ length: 14 }, () => ({ x: 20 + rand() * 360, y: 20 + rand() * 185 }));
    const edges = [];
    pts.forEach((p, i) => {
      const nearest = pts
        .map((q, j) => ({ j, d: (p.x - q.x) ** 2 + (p.y - q.y) ** 2 }))
        .filter(({ j }) => j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      nearest.forEach(({ j }) => {
        if (i < j) edges.push([p, pts[j]]);
      });
    });
    return { nodes: pts, links: edges };
  }, [slug]);

  return (
    <svg
      viewBox="0 0 400 225"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn('block size-full bg-surface', className)}
    >
      <defs>
        <pattern id={`grid-${slug}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="var(--color-line-strong)" />
        </pattern>
      </defs>
      <rect width="400" height="225" fill={`url(#grid-${slug})`} />
      <g stroke={color} strokeOpacity="0.45" strokeWidth="1">
        {links.map(([a, b], i) => (
          <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        ))}
      </g>
      <g fill={color}>
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={i % 5 === 0 ? 4 : 2.2} />
        ))}
      </g>
    </svg>
  );
}
