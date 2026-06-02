// Simplified constellation shapes as relative (0-1) coordinates
export interface ConstellationDef {
  name: string;
  points: [number, number][];
  color: string;
}

export const CONSTELLATIONS: ConstellationDef[] = [
  {
    name: 'Ursa',
    points: [[0.15, 0.35], [0.22, 0.28], [0.30, 0.32], [0.38, 0.25], [0.42, 0.38], [0.48, 0.22], [0.36, 0.18]],
    color: 'hsla(200, 70%, 70%, 0.18)',
  },
  {
    name: 'Orion',
    points: [[0.65, 0.50], [0.70, 0.38], [0.75, 0.52], [0.82, 0.35], [0.80, 0.55], [0.88, 0.42], [0.78, 0.28]],
    color: 'hsla(260, 60%, 70%, 0.15)',
  },
  {
    name: 'Cassiopeia',
    points: [[0.55, 0.20], [0.60, 0.28], [0.65, 0.22], [0.70, 0.30], [0.75, 0.20]],
    color: 'hsla(190, 60%, 65%, 0.14)',
  },
  {
    name: 'Cygnus',
    points: [[0.35, 0.65], [0.40, 0.58], [0.45, 0.62], [0.50, 0.55], [0.55, 0.60], [0.60, 0.52]],
    color: 'hsla(280, 55%, 68%, 0.13)',
  },
];

export function projectConstellation(
  def: ConstellationDef,
  width: number,
  height: number,
  offsetX: number = 0,
  offsetY: number = 0
): { x: number; y: number }[] {
  return def.points.map(([rx, ry]) => ({
    x: rx * width + offsetX,
    y: ry * height + offsetY,
  }));
}
