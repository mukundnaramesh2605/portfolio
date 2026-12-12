import type { Diagram, DiagramNode } from "@/content/diagrams";

const WIDE = { width: 960, box: 195, gap: 60, height: 72, row: 168, top: 30 };
const TALL = { width: 340, height: 60, gap: 26, label: 44 };

type Point = readonly [number, number];

/** A line through the points with an arrowhead at the last one. */
function Arrow({ points, dashed = false }: { points: readonly Point[]; dashed?: boolean }) {
  const [x, y] = points[points.length - 1];
  const [px, py] = points[points.length - 2];
  const angle = (Math.atan2(y - py, x - px) * 180) / Math.PI;
  return (
    <g className="stroke-ink">
      <polyline points={points.map((p) => p.join(",")).join(" ")} fill="none" strokeWidth="1.25" strokeDasharray={dashed ? "4 4" : undefined} />
      <path d="M-7 -4.5L0 0L-7 4.5" fill="none" strokeWidth="1.25" transform={`translate(${x} ${y}) rotate(${angle})`} />
    </g>
  );
}

function Box({ node, x, y, width, height }: { node: DiagramNode; x: number; y: number; width: number; height: number }) {
  return (
    <g>
      <rect
        x={x + 0.5}
        y={y + 0.5}
        width={width - 1}
        height={height - 1}
        className="fill-raised stroke-ink"
        strokeDasharray={node.optional ? "5 4" : undefined}
      />
      <text x={x + 14} y={y + height / 2 - 5} className="fill-ink font-sans text-[16px] font-medium">
        {node.title}
      </text>
      <text x={x + 14} y={y + height / 2 + 16} className="fill-soft font-mono text-[12.5px]">
        {node.note}
      </text>
    </g>
  );
}

function RowLabel({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text x={x} y={y} className="fill-link font-mono text-[12.5px] tracking-[0.04em] uppercase">
      {children}
    </text>
  );
}

function WideDiagram({ diagram, label }: { diagram: Diagram; label: string }) {
  const { width, box, gap, height, row: rowHeight, top } = WIDE;
  const left = (column: number) => column * (box + gap);
  const center = (column: number) => left(column) + box / 2;
  const rowY = (row: number) => top + row * rowHeight;
  const last = diagram.rows.length - 1;
  const total = rowY(last) + height + (diagram.rows[last].loop ? 46 : 2);

  return (
    <svg viewBox={`0 0 ${width} ${total}`} role="img" aria-label={label} className="hidden w-full xl:block">
      {diagram.rows.map((row, r) => {
        const y = rowY(r);
        const end = row.nodes.length - 1;
        const above = diagram.rows[r - 1];
        return (
          <g key={row.label}>
            <RowLabel x={0} y={y - 14}>{row.label}</RowLabel>
            {row.from && above && (
              <Arrow
                dashed={row.from.dashed}
                points={[
                  [center(above.nodes.length - 1), y - rowHeight + height],
                  [center(above.nodes.length - 1), y - 52],
                  [center(row.from.node), y - 52],
                  [center(row.from.node), y - 3],
                ]}
              />
            )}
            {row.nodes.map((node, c) => (
              <g key={node.title}>
                <Box node={node} x={left(c)} y={y} width={box} height={height} />
                {c > 0 && <Arrow points={[[left(c) - gap + 4, y + height / 2], [left(c) - 4, y + height / 2]]} />}
              </g>
            ))}
            {row.loop && (
              <>
                <Arrow
                  dashed
                  points={[
                    [center(end), y + height],
                    [center(end), y + height + 26],
                    [center(0), y + height + 26],
                    [center(0), y + height + 3],
                  ]}
                />
                <text x={width / 2} y={y + height + 43} textAnchor="middle" className="fill-soft font-mono text-[12.5px]">
                  {row.loop}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** One column, so the text stays readable on phones and small laptops. */
function TallDiagram({ diagram, label }: { diagram: Diagram; label: string }) {
  const { width, height, gap, label: labelSpace } = TALL;
  const rowHeights = diagram.rows.map((row) => labelSpace + row.nodes.length * (height + gap) - gap + (row.loop ? 24 : 0));
  const starts = rowHeights.map((_, r) => rowHeights.slice(0, r).reduce((sum, h) => sum + h, 0));
  const total = starts[starts.length - 1] + rowHeights[rowHeights.length - 1] + 2;

  return (
    <svg viewBox={`0 0 ${width} ${total}`} role="img" aria-label={label} className="w-full max-w-sm xl:hidden">
      {diagram.rows.map((row, r) => {
        const first = starts[r] + labelSpace;
        const boxY = (index: number) => first + index * (height + gap);
        return (
          <g key={row.label}>
            <RowLabel x={0} y={first - 14}>{row.label}</RowLabel>
            {row.from && !row.from.dashed && <Arrow points={[[width - 40, starts[r]], [width - 40, first - 3]]} />}
            {row.nodes.map((node, i) => (
              <g key={node.title}>
                <Box node={node} x={0} y={boxY(i)} width={width} height={height} />
                {i > 0 && <Arrow points={[[width - 40, boxY(i) - gap], [width - 40, boxY(i) - 3]]} />}
              </g>
            ))}
            {row.loop && (
              <text x={0} y={boxY(row.nodes.length - 1) + height + 20} className="fill-soft font-mono text-[12.5px]">
                {row.loop}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function FlowDiagram({ diagram }: { diagram: Diagram }) {
  const label = `${diagram.title}. ${diagram.description}`;
  return (
    <figure className="mt-8 mb-10 bg-paper py-2 first:mt-0">
      <WideDiagram diagram={diagram} label={label} />
      <TallDiagram diagram={diagram} label={label} />
    </figure>
  );
}
