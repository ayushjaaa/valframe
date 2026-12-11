/**
 * A repeating scalloped "cloud" wave divider — the same bump-edge motif used
 * between sections in the Kiddos mockups (see /img/work/education-*-full.webp).
 * flip=false: bumps rise up from the bottom edge (use before a colored section starts).
 * flip=true: bumps hang down from the top edge (use right after that section ends).
 */
export function CloudEdge({
  color,
  bumps = 28,
  height = 32,
  flip = false,
  className = "",
}: {
  color: string;
  bumps?: number;
  height?: number;
  flip?: boolean;
  className?: string;
}) {
  const w = height * 1.4;
  const width = bumps * w;
  const h = height;

  let d = flip ? "M0,0" : `M0,${h}`;
  for (let i = 0; i < bumps; i++) {
    const L = i * w;
    const R = L + w;
    const mid = L + w / 2;
    d += flip ? ` Q${mid},${2 * h} ${R},0` : ` Q${mid},${-h} ${R},${h}`;
  }
  d += flip ? ` L${width},${h} L0,${h} Z` : ` L${width},0 L0,0 Z`;

  return (
    <svg
      viewBox={`0 0 ${width} ${h}`}
      preserveAspectRatio="none"
      className={`block h-5 w-full lg:h-8 ${className}`}
      aria-hidden
    >
      <path d={d} fill={color} />
    </svg>
  );
}
