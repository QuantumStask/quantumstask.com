import type { LayerId, PlanePoint } from "@/lib/isometric";
import { projectPoint, projectSquare, toPath, toPoints } from "@/lib/isometric";

const THICKNESS = 9;
const GRID_STEPS = [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75];

/** An empty slot on each layer, kept for products still to come. */
const openSlots: Record<LayerId, PlanePoint> = {
  system: [0, 0.65],
  stack: [0.65, 0],
  task: [0.42, 0.42],
};

function gridPath(layer: LayerId): string {
  return GRID_STEPS.map(
    (step) =>
      toPath([projectPoint(layer, [step, -1]), projectPoint(layer, [step, 1])]) +
      toPath([projectPoint(layer, [-1, step]), projectPoint(layer, [1, step])]),
  ).join("");
}

export function LayerPlane({ id, name }: { id: LayerId; name: string }) {
  const [back, right, front, left] = projectSquare(id, [0, 0], 1);
  const [, lowerRight, lowerFront, lowerLeft] = projectSquare(id, [0, 0], 1, -THICKNESS);
  const [textX, textY] = projectPoint(id, [0.93, 0.9]);

  return (
    <>
      <polygon
        points={toPoints([left, front, right, lowerRight, lowerFront, lowerLeft])}
        className="fill-iso-base stroke-iso-rim"
      />
      <polygon
        points={toPoints([back, right, front, left])}
        fillOpacity={0.8}
        className="fill-surface stroke-iso-edge"
      />
      <path d={gridPath(id)} fill="none" strokeOpacity={0.7} className="stroke-iso-grid" />
      <text
        transform={`matrix(.894 -.447 .894 .447 ${textX} ${textY})`}
        fontSize={22}
        letterSpacing={1}
        className="fill-iso-text font-mono"
      >
        {name}
      </text>
      <polygon
        points={toPoints(projectSquare(id, openSlots[id], 0.25))}
        fill="none"
        strokeDasharray="5 5"
        className="stroke-iso-ghost"
      />
    </>
  );
}
