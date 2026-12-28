type Cell = readonly [column: number, row: number];

/** Lit cells of the "qk" pixel mark on a 9 by 5 grid, without the accent cell. */
export const PIXEL_CELLS: readonly Cell[] = [
  [1, 0], [2, 0], [0, 1], [3, 1], [0, 2], [3, 2], [0, 3], [1, 3], [2, 3], [3, 3], [3, 4],
  [5, 0], [5, 1], [5, 2], [5, 3], [5, 4], [6, 2], [7, 1], [7, 3], [8, 0],
];

export const PIXEL_ACCENT: Cell = [8, 4];

export function cellPath(x: number, y: number, size: number): string {
  const round = (value: number) => Math.round(value * 10) / 10;
  return `M${round(x)} ${round(y)}h${size}v${size}h-${size}z`;
}
