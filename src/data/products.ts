import type { LayerId, PlanePoint, ScreenPoint } from "@/lib/isometric";

type Layer = { id: LayerId; name: string; meaning: string };

/** Ordered as drawn, from the top layer down. */
export const layers: readonly Layer[] = [
  { id: "task", name: "Task", meaning: "Productive workflows" },
  { id: "stack", name: "Stack", meaning: "Technology stacks" },
  { id: "system", name: "System", meaning: "Integrated systems" },
];

export type DiagramPlacement = {
  /** Center of the module on its layer. */
  at: PlanePoint;
  /** Connection from the core of the layer to the edge of the module. */
  route: readonly PlanePoint[];
  label: { position: ScreenPoint; side: "above" | "left" | "right" };
  leader: readonly [from: ScreenPoint, to: ScreenPoint];
};

type ProductEntry = {
  slug: string;
  name: string;
  category: string;
  description: string;
  layer: LayerId;
  /** Leave out to keep the product off the architecture diagram; every list still shows it. */
  diagram?: DiagramPlacement;
};

const entries = [
  {
    slug: "qserver",
    name: "QServer",
    category: "Infrastructure",
    description: "Reliable server infrastructure and management solutions.",
    layer: "system",
    diagram: {
      at: [0.65, 0],
      route: [[0, 0], [0.4, 0]],
      label: { position: [582, 576], side: "right" },
      leader: [[512, 576], [576, 576]],
    },
  },
  {
    slug: "qdevtools",
    name: "QDevTools",
    category: "Developer Productivity",
    description: "Tools and utilities designed to simplify everyday development workflows.",
    layer: "task",
    diagram: {
      at: [-0.55, 0.2],
      route: [[0, 0], [0, 0.2], [-0.3, 0.2]],
      label: { position: [245, 64], side: "above" },
      leader: [[245, 68], [245, 112]],
    },
  },
  {
    slug: "qsource",
    name: "QSource",
    category: "Source Management",
    description: "Solutions for organizing, managing, and improving software source workflows.",
    layer: "stack",
    diagram: {
      at: [0, 0.65],
      route: [[0, 0], [0, 0.4]],
      label: { position: [122, 411], side: "left" },
      leader: [[128, 411], [188, 411]],
    },
  },
  {
    slug: "qkits",
    name: "QKits",
    category: "AI & Automation",
    description:
      "AI-powered developer workflows, agent skills, MCP integrations, and automation tools.",
    layer: "task",
    diagram: {
      at: [0.2, -0.55],
      route: [[0, 0], [0.2, 0], [0.2, -0.3]],
      label: { position: [455, 64], side: "above" },
      leader: [[455, 68], [455, 112]],
    },
  },
] as const satisfies readonly ProductEntry[];

export type ProductSlug = (typeof entries)[number]["slug"];
export type Product = ProductEntry & { slug: ProductSlug };

export const products: readonly Product[] = entries;

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getLayer(id: LayerId): Layer {
  const layer = layers.find((candidate) => candidate.id === id);
  if (!layer) throw new Error(`Unknown layer: ${id}`);
  return layer;
}

export function productPath(slug: ProductSlug): string {
  return `/products/${slug}/`;
}
