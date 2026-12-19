// Board + jigsaw generation. Pure functions of (mask, rng): no Math.random here.

export const DIRS = [
  { dr: -1, dc: 0, name: 'up' },
  { dr: 0, dc: 1, name: 'right' },
  { dr: 1, dc: 0, name: 'down' },
  { dr: 0, dc: -1, name: 'left' },
];

function dirBetween(grid, a, b) {
  const dr = Math.floor(b / grid) - Math.floor(a / grid);
  const dc = (b % grid) - (a % grid);
  return DIRS.findIndex(d => d.dr === dr && d.dc === dc);
}

/** Cells from (just past) the head to the board edge, in order. */
export function rayCells(grid, head, dir) {
  const out = [];
  const { dr, dc } = DIRS[dir];
  let r = Math.floor(head / grid) + dr, c = (head % grid) + dc;
  while (r >= 0 && r < grid && c >= 0 && c < grid) {
    out.push(r * grid + c);
    r += dr; c += dc;
  }
  return out;
}

/**
 * Fill the silhouette with arrows.
 * Arrow = { id, cells: [tail ... head], dir }.
 * Solvability: an arrow is only placed if its exit ray is clear of every arrow
 * placed before it, so removing arrows in reverse placement order always works.
 * Cells are visited roughly from the centre outwards so the outer arrows (placed
 * last, removed first) can still find a clear way out.
 */
export function generateArrows(mask, grid, rng, { maxLen }) {
  const occ = new Int16Array(grid * grid).fill(-1);
  const arrows = [];
  const inside = [];
  let sr = 0, sc = 0;
  for (let i = 0; i < mask.length; i++) if (mask[i]) { inside.push(i); sr += Math.floor(i / grid); sc += i % grid; }
  if (!inside.length) return { arrows, empty: [] };
  const cr = sr / inside.length, cc = sc / inside.length;
  const key = new Map();
  for (const i of inside) {
    const d = Math.hypot(Math.floor(i / grid) - cr, (i % grid) - cc) / grid;
    key.set(i, d + rng.next() * 0.12);
  }
  inside.sort((a, b) => key.get(a) - key.get(b));

  const free = (i) => i >= 0 && mask[i] && occ[i] === -1;
  const neighbour = (i, d) => {
    const r = Math.floor(i / grid) + DIRS[d].dr, c = (i % grid) + DIRS[d].dc;
    return r < 0 || r >= grid || c < 0 || c >= grid ? -1 : r * grid + c;
  };
  const rayClear = (head, dir, own) => {
    for (const j of rayCells(grid, head, dir)) if (occ[j] !== -1 || own.has(j)) return false;
    return true;
  };

  const place = (cells, dir) => {
    const id = arrows.length;
    for (const c of cells) occ[c] = id;
    arrows.push({ id, cells, dir });
  };

  for (const start of inside) {
    if (occ[start] !== -1) continue;
    let best = null;
    const target = rng.int(2, maxLen);
    for (let attempt = 0; attempt < 28 && !(best && best.cells.length >= target); attempt++) {
      // random self-avoiding walk, preferring to keep going straight
      const path = [start];
      const seen = new Set(path);
      let d = rng.int(0, 3);
      while (path.length < target) {
        const cur = path[path.length - 1];
        const opts = [];
        for (let k = 0; k < 4; k++) {
          if (k === (d + 2) % 4) continue;
          const n = neighbour(cur, k);
          if (n >= 0 && free(n) && !seen.has(n)) opts.push(k);
        }
        if (!opts.length) break;
        const nd = opts.includes(d) && rng.chance(0.62) ? d : rng.pick(opts);
        const n = neighbour(cur, nd);
        path.push(n); seen.add(n); d = nd;
      }
      // longest prefix whose head has a clear exit
      for (let k = path.length; k >= 2; k--) {
        if (best && k <= best.cells.length) break;
        const cells = path.slice(0, k);
        const dir = dirBetween(grid, cells[k - 2], cells[k - 1]);
        if (rayClear(cells[k - 1], dir, new Set(cells))) { best = { cells, dir }; break; }
      }
    }
    if (best) { place(best.cells, best.dir); continue; }
    // a single-cell arrow as a last resort
    const dirs = rng.shuffle([0, 1, 2, 3]);
    const own = new Set([start]);
    const dir = dirs.find(dd => rayClear(start, dd, own));
    if (dir !== undefined) place([start], dir);
  }

  // Tail-growing pass: let arrows grow backwards into leftover cells (and get a
  // bit longer in general). The head and its exit ray never change, so this keeps
  // the board solvable as long as the new cell is not on the exit ray of any arrow
  // placed later (those are removed earlier and must not be blocked) or on the
  // arrow's own ray.
  const lastRay = new Int16Array(grid * grid).fill(-1); // highest arrow id whose ray crosses the cell
  for (const a of arrows) for (const j of rayCells(grid, a.cells[a.cells.length - 1], a.dir)) lastRay[j] = Math.max(lastRay[j], a.id);
  // (Every cell still free at this point is a leftover the walks could not use.)
  for (let pass = 0, changed = true; changed && pass < grid * 2; pass++) {
    changed = false;
    // shortest arrows get first pick, so 1-cell arrows grow into proper ones
    const byLen = rng.shuffle(arrows.slice()).sort((p, q) => p.cells.length - q.cells.length);
    for (const a of byLen) {
      const tail = a.cells[0];
      for (const d of rng.shuffle([0, 1, 2, 3])) {
        const x = neighbour(tail, d);
        if (!free(x) || lastRay[x] >= a.id) continue;
        a.cells.unshift(x); occ[x] = a.id; changed = true;
        break;
      }
    }
  }

  const empty = inside.filter(i => occ[i] === -1);
  return { arrows, empty };
}

/**
 * Jigsaw: random tab directions for every inner edge, plus a shuffle in which
 * no piece starts in its own slot.
 * h[r][c]: edge between (r,c) and (r+1,c); v[r][c]: edge between (r,c) and (r,c+1).
 * Each edge = { s: +1 tab points down/right, -1 up/left; off: knob shift; size }.
 */
export function generateJigsaw(n, rng) {
  const edge = () => ({ s: rng.chance(0.5) ? 1 : -1, off: rng.range(-0.06, 0.06), size: rng.range(0.9, 1.08) });
  const h = [], v = [];
  for (let r = 0; r < n - 1; r++) { h.push([]); for (let c = 0; c < n; c++) h[r].push(edge()); }
  for (let r = 0; r < n; r++) { v.push([]); for (let c = 0; c < n - 1; c++) v[r].push(edge()); }
  const total = n * n;
  let slots;
  do {
    slots = rng.shuffle([...Array(total).keys()]);
  } while (slots.some((p, i) => p === i));
  return { n, h, v, slots };
}
