export const LEVELS = [
  {
    id: 1, name: 'First Light', subtitle: 'Learn to bend the beam.', size: 6,
    source: { x: 0, y: 2, dir: 0 }, target: { x: 2, y: 5 },
    mirrors: [{ x: 2, y: 2, solution: '\\', initial: '/' }],
    hint: 'The beam needs to turn downward. Try the other mirror angle.'
  },
  {
    id: 2, name: 'Double Bend', subtitle: 'Two mirrors. One clear path.', size: 6,
    source: { x: 0, y: 1, dir: 0 }, target: { x: 5, y: 3 },
    mirrors: [
      { x: 2, y: 1, solution: '\\', initial: '/' },
      { x: 2, y: 3, solution: '\\', initial: '/' }
    ],
    hint: 'Turn south at the first mirror, then east at the second.'
  },
  {
    id: 3, name: 'Northern Route', subtitle: 'Find the route around the grid.', size: 6,
    source: { x: 0, y: 4, dir: 0 }, target: { x: 4, y: 5 },
    mirrors: [
      { x: 1, y: 4, solution: '/', initial: '\\' },
      { x: 1, y: 1, solution: '/', initial: '\\' },
      { x: 4, y: 1, solution: '\\', initial: '/' }
    ],
    hint: 'Go north, then east, then south.'
  },
  {
    id: 4, name: 'The Long Way', subtitle: 'A route around the edges.', size: 6,
    source: { x: 0, y: 0, dir: 0 }, target: { x: 0, y: 4 },
    mirrors: [
      { x: 4, y: 0, solution: '\\', initial: '/' },
      { x: 4, y: 4, solution: '/', initial: '\\' }
    ],
    hint: 'Head east, turn south, then turn west.'
  },
  {
    id: 5, name: 'Switchback', subtitle: 'Three turns to reach the exit.', size: 6,
    source: { x: 0, y: 5, dir: 0 }, target: { x: 1, y: 0 },
    mirrors: [
      { x: 3, y: 5, solution: '/', initial: '\\' },
      { x: 3, y: 2, solution: '\\', initial: '/' },
      { x: 1, y: 2, solution: '\\', initial: '/' }
    ],
    hint: 'North, west, then north again.'
  },
  {
    id: 6, name: 'Return Path', subtitle: 'Loop around without losing the light.', size: 6,
    source: { x: 0, y: 3, dir: 0 }, target: { x: 0, y: 0 },
    mirrors: [
      { x: 2, y: 3, solution: '\\', initial: '/' },
      { x: 2, y: 5, solution: '/', initial: '\\' },
      { x: 0, y: 5, solution: '\\', initial: '/' }
    ],
    hint: 'Go south, west, and finally north.'
  },
  {
    id: 7, name: 'Four Corners', subtitle: 'A more intricate route.', size: 6,
    source: { x: 0, y: 2, dir: 0 }, target: { x: 2, y: 3 },
    mirrors: [
      { x: 1, y: 2, solution: '/', initial: '\\' },
      { x: 1, y: 0, solution: '/', initial: '\\' },
      { x: 4, y: 0, solution: '\\', initial: '/' },
      { x: 4, y: 3, solution: '/', initial: '\\' }
    ],
    hint: 'North, east, south, then west.'
  },
  {
    id: 8, name: 'Lumen Master', subtitle: 'Four mirrors. One final beam.', size: 6,
    source: { x: 0, y: 1, dir: 0 }, target: { x: 3, y: 2 },
    mirrors: [
      { x: 2, y: 1, solution: '\\', initial: '/' },
      { x: 2, y: 4, solution: '\\', initial: '/' },
      { x: 5, y: 4, solution: '/', initial: '\\' },
      { x: 5, y: 2, solution: '\\', initial: '/' }
    ],
    hint: 'South, east, north, then west.'
  }
];
