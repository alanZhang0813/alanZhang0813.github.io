export const PixelIcon = ({
  rows,
  size = 64,
}: {
  rows: string[];
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${rows[0].length} ${rows.length}`}
    shapeRendering="crispEdges"
    fill="currentColor"
    aria-hidden="true"
  >
    {rows.flatMap((row, y) =>
      [...row].map((ch, x) =>
        ch === "#" ? (
          <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
        ) : null,
      ),
    )}
  </svg>
);
