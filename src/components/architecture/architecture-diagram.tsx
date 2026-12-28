"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { siteConfig } from "@/config/site";
import { layers, productPath, products, type ProductSlug } from "@/data/products";
import { DIAGRAM, projectPoint, projectSquare, toPath, toPoints, type LayerId } from "@/lib/isometric";
import { LayerList } from "./layer-list";
import { LayerPlane } from "./layer-plane";
import {
  Connection,
  ModuleConnection,
  ProductModule,
  type DiagramProduct,
  type Emphasis,
} from "./product-module";

const VIEW_BOX = `0 ${DIAGRAM.top} ${DIAGRAM.width} ${DIAGRAM.height}`;

const diagramProducts = products.filter(
  (product): product is DiagramProduct => product.diagram !== undefined,
);

/** Bottom to top, so that upper layers cover the links rising from below. */
const drawOrder = [...layers].reverse();

const description = `Architecture with three layers, joined by one ${siteConfig.name} core. ${layers
  .map(({ id, name }) => {
    const names = diagramProducts.filter(({ layer }) => layer === id).map((product) => product.name);
    return `${name}: ${names.join(", ")}.`;
  })
  .join(" ")}`;

/** On load the layers start close together and move apart. */
const settleClassNames: Record<LayerId, string> = {
  task: "[--settle-from:56px]",
  stack: "",
  system: "[--settle-from:-56px]",
};

const labelSides = {
  above: "-translate-x-1/2 -translate-y-full text-center",
  left: "-translate-x-full -translate-y-1/2 text-right",
  right: "-translate-y-1/2 text-left",
} as const;

function coreLinkPath(layer: LayerId): string {
  const [x, y] = projectPoint(layer, [0, 0], 4);
  return toPath([[x, y], [x, y + 4 - DIAGRAM.layerGap]]);
}

type ArchitectureDiagramProps = {
  /** Stays emphasized while the visitor is not pointing at another product. */
  highlighted?: ProductSlug;
  withLayerList?: boolean;
};

export function ArchitectureDiagram({ highlighted, withLayerList = false }: ArchitectureDiagramProps) {
  const router = useRouter();
  const [pointedAt, setPointedAt] = useState<ProductSlug | null>(null);
  // A product that is not on the diagram must not dim the ones that are.
  const active = diagramProducts.find(({ slug }) => slug === (pointedAt ?? highlighted))?.slug;
  const clear = () => setPointedAt(null);

  const emphasisOf = (slug: ProductSlug): Emphasis => {
    if (!active) return "none";
    return active === slug ? "active" : "dimmed";
  };

  // A tap only highlights the module; the labels and the list are the links on touch screens.
  const handleModuleClick = (event: MouseEvent, slug: ProductSlug) => {
    const { pointerType } = event.nativeEvent as PointerEvent;
    if (pointerType === "mouse") router.push(productPath(slug));
    else setPointedAt(slug);
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="relative mx-auto w-full max-w-175 lg:mt-16">
        <svg
          role="img"
          aria-label={description}
          viewBox={VIEW_BOX}
          className="block h-auto w-full overflow-visible"
        >
          {drawOrder.map(({ id, name }, index) => {
            const layerProducts = diagramProducts.filter((product) => product.layer === id);
            return (
              <g key={id} className={`motion-safe:animate-settle ${settleClassNames[id]}`}>
                <LayerPlane id={id} name={name} />
                {layerProducts.map((product) => (
                  <ModuleConnection
                    key={product.slug}
                    product={product}
                    emphasis={emphasisOf(product.slug)}
                  />
                ))}
                <polygon
                  points={toPoints(projectSquare(id, [0, 0], 0.07))}
                  className="fill-foreground"
                />
                {layerProducts.map((product) => (
                  <ProductModule
                    key={product.slug}
                    product={product}
                    emphasis={emphasisOf(product.slug)}
                    onEnter={() => setPointedAt(product.slug)}
                    onLeave={clear}
                    onClick={(event) => handleModuleClick(event, product.slug)}
                  />
                ))}
                {index < drawOrder.length - 1 && (
                  <Connection path={coreLinkPath(id)} className="stroke-primary" />
                )}
              </g>
            );
          })}
        </svg>

        <div className="hidden motion-safe:animate-appear lg:block">
          <svg
            aria-hidden="true"
            viewBox={VIEW_BOX}
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
          >
            <path
              d={diagramProducts.map(({ diagram }) => toPath(diagram.leader)).join("")}
              fill="none"
              className="stroke-iso-edge-bright"
            />
          </svg>
          {diagramProducts.map(({ slug, name, category, diagram }) => {
            const [x, y] = diagram.label.position;
            return (
              <Link
                key={slug}
                href={productPath(slug)}
                aria-current={slug === highlighted ? "page" : undefined}
                onMouseEnter={() => setPointedAt(slug)}
                onMouseLeave={clear}
                onFocus={() => setPointedAt(slug)}
                onBlur={clear}
                style={{
                  left: `${(x / DIAGRAM.width) * 100}%`,
                  top: `${((y - DIAGRAM.top) / DIAGRAM.height) * 100}%`,
                }}
                className={`absolute py-1 whitespace-nowrap transition-colors duration-300 ${
                  labelSides[diagram.label.side]
                } ${emphasisOf(slug) === "dimmed" ? "text-muted" : ""}`}
              >
                <span className="block text-[1.0625rem] leading-5.5 font-semibold">{name}</span>
                <span className="block text-[0.8125rem] leading-4.5 text-muted">{category}</span>
              </Link>
            );
          })}
        </div>
      </div>
      {withLayerList && <LayerList onEnter={setPointedAt} onLeave={clear} />}
    </div>
  );
}
