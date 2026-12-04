/**
 * DermaAI mark: three dots (the three examiner branches) and one square (the soft-vote decision)
 * on a 2 × 2 grid. Built in CSS rather than SVG.
 */
export default function Logo({ size = 26 }: { size?: number }) {
  const cell = size * (9 / 24);
  const gap = size * (2 / 24);
  return (
    <span
      aria-hidden="true"
      className="inline-grid shrink-0 grid-cols-2"
      style={{ width: size, height: size, gap, padding: size * (2 / 24) }}
    >
      {[0, 1, 2].map((i) => (
        <span key={i} className="rounded-full bg-forest" style={{ width: cell, height: cell }} />
      ))}
      <span
        className="bg-forest"
        style={{ width: cell, height: cell, borderRadius: size * (1.5 / 24) }}
      />
    </span>
  );
}
