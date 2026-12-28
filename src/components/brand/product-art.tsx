import type { ReactNode } from "react";
import type { ProductSlug } from "@/data/products";
import { cellPath, PIXEL_ACCENT, PIXEL_CELLS } from "./pixel-letters";

type Artwork = {
  viewBox: string;
  /** How the artwork fits a panel much wider than itself: cropped, or shown whole. */
  wideFit: "slice" | "meet";
  content: ReactNode;
};

/** Bottom to top, so that each slab covers the one below it. */
const SLAB_POSITIONS = [262, 208, 154, 100];

function ServerSlab({ y, lit }: { y: number; lit: boolean }) {
  return (
    <g className="stroke-iso-edge-bright">
      <path d={`M130 ${y}L320 ${y + 95}V${y + 117}L130 ${y + 22}Z`} className="fill-iso-left" />
      <path d={`M510 ${y}L320 ${y + 95}V${y + 117}L510 ${y + 22}Z`} className="fill-iso-right" />
      <path d={`M320 ${y - 95}L510 ${y}L320 ${y + 95}L130 ${y}Z`} className="fill-iso-top" />
      <path
        d={`M178 ${y + 35}l34 17`}
        strokeWidth={4}
        strokeLinecap="round"
        className={lit ? "stroke-accent" : undefined}
      />
    </g>
  );
}

function CommitNode({ x, y, className }: { x: number; y: number; className: string }) {
  return <circle cx={x} cy={y} r={11} strokeWidth={4} className={`fill-surface ${className}`} />;
}

const pixel = (column: number, row: number) =>
  cellPath((column + 5) * 36 - 18, (row + 3) * 36 - 4, 28);

function unlitCells(): string {
  const lit = new Set([...PIXEL_CELLS, PIXEL_ACCENT].map(([column, row]) => `${column}:${row}`));
  let path = "";
  for (let row = -3; row < 8; row++) {
    for (let column = -5; column < 14; column++) {
      if (!lit.has(`${column}:${row}`)) path += pixel(column, row);
    }
  }
  return path;
}

const artworks: Record<ProductSlug, Artwork> = {
  qserver: {
    viewBox: "0 0 640 380",
    wideFit: "slice",
    content: SLAB_POSITIONS.map((y, index) => (
      <ServerSlab key={y} y={y} lit={index === SLAB_POSITIONS.length - 1} />
    )),
  },
  qdevtools: {
    viewBox: "0 0 480 380",
    wideFit: "meet",
    content: (
      <g transform="translate(0 -26)" fill="none">
        <path d="M290 338A168 168 0 1 1 377 236" strokeWidth={30} className="stroke-iso-rim" />
        <path d="M172 116L246 190L172 264" strokeWidth={26} className="stroke-foreground" />
        <path d="M330 338H440" strokeWidth={30} className="stroke-primary motion-safe:animate-cursor" />
      </g>
    ),
  },
  qsource: {
    viewBox: "0 0 480 380",
    wideFit: "meet",
    content: (
      <>
        {/* The open-ended lanes run far past the frame so they reach the edges of any panel. */}
        <g fill="none" strokeWidth={4}>
          <path d="M-900 270H1400" className="stroke-iso-edge-bright" />
          <path
            d="M70 270C120 270 110 180 160 180H330C380 180 370 270 420 270"
            className="stroke-primary"
          />
          <path d="M160 180C205 180 195 92 240 92H1400" className="stroke-foreground" />
        </g>
        <CommitNode x={70} y={270} className="stroke-iso-node" />
        <CommitNode x={245} y={270} className="stroke-iso-node" />
        <CommitNode x={420} y={270} className="stroke-accent" />
        <CommitNode x={160} y={180} className="stroke-primary" />
        <CommitNode x={290} y={180} className="stroke-primary" />
        <CommitNode x={250} y={92} className="stroke-foreground" />
        <CommitNode x={390} y={92} className="stroke-foreground" />
      </>
    ),
  },
  qkits: {
    viewBox: "0 0 640 380",
    wideFit: "slice",
    content: (
      <>
        <path d={unlitCells()} className="fill-iso-faint" />
        <path
          d={PIXEL_CELLS.map(([column, row]) => pixel(column, row)).join("")}
          className="fill-foreground"
        />
        <path d={pixel(...PIXEL_ACCENT)} className="fill-accent" />
      </>
    ),
  },
};

type ProductArtProps = { slug: ProductSlug; className: string; wide?: boolean };

export function ProductArt({ slug, className, wide = false }: ProductArtProps) {
  const { viewBox, wideFit, content } = artworks[slug];
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      preserveAspectRatio={`xMidYMid ${wide ? wideFit : "slice"}`}
      className={`block w-full overflow-visible ${className}`}
    >
      {content}
    </svg>
  );
}
