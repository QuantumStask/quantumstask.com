import type { ReactNode } from "react";
import type { ProductSlug } from "@/data/products";
import { cellPath, PIXEL_ACCENT, PIXEL_CELLS } from "./pixel-letters";

/** The open "Q" ring shared by QServer and QDevTools. */
const RING = "M29.8 37.5A16 16 0 1 1 38.2 27.9";

const pixel = ([column, row]: readonly [number, number]) =>
  cellPath(3.5 + column * 4.7, 12.5 + row * 4.7, 3.7);

/** Drawn on a 48 px grid with 3 px strokes. The accent follows --icon-accent. */
const glyphs: Record<ProductSlug, ReactNode> = {
  qserver: (
    <>
      <path d={`${RING}M16 17h14v5h-14zM16 25h14v5h-14z`} />
      <path d="M32.5 32.5L40.5 39.5" className="stroke-(--icon-accent)" />
    </>
  ),
  qdevtools: (
    <>
      <path d={`${RING}M19.5 17L25.5 23L19.5 29`} />
      <path d="M35 38H43" className="stroke-(--icon-accent)" />
    </>
  ),
  qsource: (
    <>
      <path d="M13 17v3a4 4 0 0 0 4 4h14a4 4 0 0 0 4-4v-3M24 24v7" />
      <circle cx="13" cy="12" r="5" />
      <circle cx="35" cy="12" r="5" />
      <circle cx="24" cy="36" r="5" className="stroke-(--icon-accent)" />
    </>
  ),
  qkits: (
    <g stroke="none">
      <path d={PIXEL_CELLS.map(pixel).join("")} fill="currentColor" />
      <path d={pixel(PIXEL_ACCENT)} className="fill-(--icon-accent)" />
    </g>
  ),
};

/** The bare shapes, for use inside another SVG. Set --icon-accent on an ancestor. */
export function ProductGlyph({ slug }: { slug: ProductSlug }) {
  return (
    <g fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      {glyphs[slug]}
    </g>
  );
}

export function ProductIcon({ slug, className }: { slug: ProductSlug; className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`shrink-0 [--icon-accent:var(--color-accent)] ${className}`}
    >
      <ProductGlyph slug={slug} />
    </svg>
  );
}
