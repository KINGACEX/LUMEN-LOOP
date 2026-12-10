const DELTAS = [
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
  { x: 0, y: -1 }
];

export function reflect(direction, orientation) {
  const slash = [3, 2, 1, 0];
  const backslash = [1, 0, 3, 2];
  return (orientation === '/') ? slash[direction] : backslash[direction];
}

export function traceBeam(level, orientations = {}) {
  const mirrorMap = new Map(level.mirrors.map((m, index) => [
    `${m.x},${m.y}`,
    { ...m, index, orientation: orientations[index] ?? m.initial }
  ]));
  const path = [];
  const seen = new Set();
  let x = level.source.x;
  let y = level.source.y;
  let direction = level.source.dir;
  const limit = level.size * level.size * 8;

  for (let step = 0; step < limit; step += 1) {
    const state = `${x},${y},${direction}`;
    if (seen.has(state)) return { path, hitTarget: false, loop: true };
    seen.add(state);
    path.push({ x, y, direction });
    if (x === level.target.x && y === level.target.y) {
      return { path, hitTarget: true, loop: false };
    }
    const mirror = mirrorMap.get(`${x},${y}`);
    if (mirror) direction = reflect(direction, mirror.orientation);
    const delta = DELTAS[direction];
    x += delta.x;
    y += delta.y;
    if (x < 0 || y < 0 || x >= level.size || y >= level.size) {
      return { path, hitTarget: false, loop: false };
    }
  }
  return { path, hitTarget: false, loop: true };
}

export function solutionFor(level) {
  return Object.fromEntries(level.mirrors.map((mirror, index) => [index, mirror.solution]));
}

export function isSolved(level, orientations = {}) {
  return traceBeam(level, orientations).hitTarget;
}
