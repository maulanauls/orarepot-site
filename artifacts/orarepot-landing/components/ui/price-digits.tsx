'use client';

// Each glyph is a line path on a 12 x 20 grid.
const GLYPHS: Record<string, { d: string; w: number }> = {
  '0': { d: 'M1 1H11V19H1Z', w: 12 },
  '1': { d: 'M3 4L7 1V19', w: 10 },
  '2': { d: 'M1 1H11V10H1V19H11', w: 12 },
  '3': { d: 'M1 1H11V19H1M3 10H11', w: 12 },
  '4': { d: 'M1 1V10H11M11 1V19', w: 12 },
  '5': { d: 'M11 1H1V10H11V19H1', w: 12 },
  '6': { d: 'M11 1H1V19H11V10H1', w: 12 },
  '7': { d: 'M1 1H11V19', w: 12 },
  '8': { d: 'M1 1H11V19H1ZM1 10H11', w: 12 },
  '9': { d: 'M1 19H11V1H1V10H11', w: 12 },
  '.': { d: 'M1.5 17.5H3.5V19.5H1.5Z', w: 5 },
};
const GAP = 4;
const DEPTH = 2.6;
const STEPS = 8;

/**
 * Price figures drawn as solid isometric block digits: a flat face, an extruded side,
 * and a thin groove down each stroke like athletic numerals.
 */
export function PriceDigits({ value, className }: { value: string; className?: string }) {
  let x = 0;
  const placed = [...value].flatMap((ch) => {
    const glyph = GLYPHS[ch];
    if (!glyph) return [];
    const at = x;
    x += glyph.w + GAP;
    return [{ ...glyph, x: at }];
  });
  const width = Math.max(x - GAP, 1) + DEPTH + 4;
  const height = 20 + DEPTH + 4;
  const paths = placed.map((g, i) => <path key={i} d={g.d} transform={`translate(${g.x} 0)`} />);
  const layers = Array.from({ length: STEPS }, (_, i) => (DEPTH * (STEPS - i)) / STEPS);

  return (
    <svg
      className={['price-digits', className].filter(Boolean).join(' ')}
      viewBox={`-2 -2 ${width} ${height}`}
      role="img"
      aria-label={value}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <g fill="none" strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3.6">
        {/* Extruded side, stacked from the back */}
        {layers.map((d) => (
          <g key={d} className="price-digits-side" transform={`translate(${d} ${d * 0.6})`}>
            {paths}
          </g>
        ))}
        {/* Face */}
        <g className="price-digits-face">{paths}</g>
      </g>
      {/* Groove and top highlight */}
      <g fill="none" strokeLinecap="square" strokeLinejoin="miter">
        <g className="price-digits-groove" strokeWidth="0.5">{paths}</g>
        <g className="price-digits-shine" strokeWidth="0.45" transform="translate(-0.9 -0.9)">{paths}</g>
      </g>
    </svg>
  );
}
