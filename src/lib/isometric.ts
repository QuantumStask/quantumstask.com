export type LayerId = "system" | "stack" | "task";

/** A position on a layer: both axes run from -1 to 1, with 0,0 at its center. */
export type PlanePoint = readonly [u: number, v: number];
export type ScreenPoint = readonly [x: number, y: number];

export const DIAGRAM = { width: 700, height: 625, top: 60, centerX: 350, layerGap: 165 } as const;

const LAYER_Y: Record<LayerId, number> = { task: 200, stack: 365, system: 530 };
const HALF_WIDTH = 140;
const HALF_HEIGHT = 70;

/** Projects a layer position to diagram coordinates, `lift` units above the layer. */
export function projectPoint(layer: LayerId, [u, v]: PlanePoint, lift = 0): ScreenPoint {
  return [
    DIAGRAM.centerX + (u - v) * HALF_WIDTH,
    LAYER_Y[layer] + (u + v) * HALF_HEIGHT - lift,
  ];
}

/** The corners of a square on a layer, in the order back, right, front, left. */
export function projectSquare(layer: LayerId, [u, v]: PlanePoint, half: number, lift = 0) {
  return [
    projectPoint(layer, [u - half, v - half], lift),
    projectPoint(layer, [u + half, v - half], lift),
    projectPoint(layer, [u + half, v + half], lift),
    projectPoint(layer, [u - half, v + half], lift),
  ] as const;
}

const round = (value: number) => Math.round(value * 10) / 10;

export function toPoints(points: readonly ScreenPoint[]): string {
  return points.map(([x, y]) => `${round(x)},${round(y)}`).join(" ");
}

export function toPath(points: readonly ScreenPoint[]): string {
  return points.map(([x, y], index) => `${index ? "L" : "M"}${round(x)} ${round(y)}`).join("");
}
