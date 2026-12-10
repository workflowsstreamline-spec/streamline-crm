// The Streamline Workflows mark (brand guidelines §02): eight nodes, the
// middle row fused into one bar. Never rotate, skew, stretch or recolour.
// Light ground: forest nodes + ember bar. The Streamline dark theme (a forest
// ground) flips --mark-node / --mark-bar to cream + sage in globals.css.
export function StreamlineMark({
  size = 32,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const node = "var(--mark-node, #1E3B2C)";
  const bar = "var(--mark-bar, #C2410C)";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      role="img"
      aria-label="Streamline Workflows"
      className={className}
    >
      {[22, 78].flatMap((cy) =>
        [18, 44, 70].map((cx) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="7" fill={node} />
        )),
      )}
      <circle cx="18" cy="50" r="7" fill={node} />
      <rect x="37" y="43" width="47" height="14" rx="7" fill={bar} />
    </svg>
  );
}
