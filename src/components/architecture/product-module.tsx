import type { MouseEvent } from "react";
import { ProductGlyph } from "@/components/brand/product-icon";
import type { DiagramPlacement, Product } from "@/data/products";
import { projectPoint, projectSquare, toPath, toPoints } from "@/lib/isometric";

export type Emphasis = "none" | "active" | "dimmed";
export type DiagramProduct = Product & { diagram: DiagramPlacement };

const HALF_SIZE = 0.25;
const HEIGHT = 28;

const lineColors: Record<Emphasis, string> = {
  none: "stroke-primary",
  active: "stroke-accent",
  dimmed: "stroke-iso-quiet",
};

/** A glowing line with a signal that travels along it. */
export function Connection({ path, className }: { path: string; className: string }) {
  return (
    <g fill="none" strokeLinejoin="round">
      <g className={`transition-[stroke] duration-300 ${className}`}>
        <path d={path} strokeOpacity={0.22} strokeWidth={11} />
        <path d={path} strokeWidth={2.5} />
      </g>
      <path
        d={path}
        pathLength={100}
        strokeWidth={2.5}
        strokeDasharray="12 188"
        strokeDashoffset={12}
        className="stroke-accent motion-safe:animate-signal"
      />
    </g>
  );
}

export function ModuleConnection({
  product: { layer, diagram },
  emphasis,
}: {
  product: DiagramProduct;
  emphasis: Emphasis;
}) {
  const path = toPath(diagram.route.map((point) => projectPoint(layer, point)));
  return <Connection path={path} className={lineColors[emphasis]} />;
}

type ProductModuleProps = {
  product: DiagramProduct;
  emphasis: Emphasis;
  onEnter: () => void;
  onLeave: () => void;
  onClick: (event: MouseEvent) => void;
};

export function ProductModule({
  product: { slug, layer, diagram },
  emphasis,
  onEnter,
  onLeave,
  onClick,
}: ProductModuleProps) {
  const isActive = emphasis === "active";
  const [back, right, front, left] = projectSquare(layer, diagram.at, HALF_SIZE, HEIGHT);
  const [, baseRight, baseFront, baseLeft] = projectSquare(layer, diagram.at, HALF_SIZE);
  const [x, y] = projectPoint(layer, diagram.at, HEIGHT);

  return (
    <g
      data-module={slug}
      data-emphasis={emphasis}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onClick}
      strokeLinejoin="round"
      className={`cursor-pointer transition-opacity duration-300 ${
        emphasis === "dimmed" ? "opacity-60" : ""
      } ${
        isActive
          ? "stroke-iso-active-edge [--icon-accent:var(--color-foreground)]"
          : "stroke-iso-edge [--icon-accent:var(--color-accent)]"
      }`}
    >
      <polygon points={toPoints([left, front, baseFront, baseLeft])} className="fill-iso-left" />
      <polygon points={toPoints([right, front, baseFront, baseRight])} className="fill-iso-right" />
      <polygon
        points={toPoints([back, right, front, left])}
        className={`transition-[fill] duration-300 ${isActive ? "fill-iso-active" : "fill-iso-top"}`}
      />
      <g transform={`matrix(.98 -.49 .98 .49 ${x} ${y}) translate(-24 -24)`}>
        <ProductGlyph slug={slug} />
      </g>
    </g>
  );
}
