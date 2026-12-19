// Levels. A level is a shape + a difficulty + a fixed seed, so a level always
// produces exactly the same arrows and the same jigsaw shuffle.
// There are a million of them: nothing is stored, each one is computed from its number.

import { createRng, subSeed } from './rng.js';

export const LEVEL_COUNT = 1_000_000;
export const CHAPTER_SIZE = 50;
export const CHAPTER_COUNT = Math.ceil(LEVEL_COUNT / CHAPTER_SIZE);

export const DIFFICULTIES = {
  easy:   { label: 'Easy',   grid: 15, pieces: 3, maxLen: 6 },
  medium: { label: 'Medium', grid: 19, pieces: 4, maxLen: 8 },
  hard:   { label: 'Hard',   grid: 23, pieces: 5, maxLen: 10 },
};

const SHAPE_ORDER = ['heart', 'teddy', 'flower', 'star', 'cat', 'butterfly', 'house', 'fish', 'balloon'];

// Hand-picked seeds for the first 30 levels (the original tutorial-style ramp).
const FIRST_SEEDS = [
  48271, 91123, 30517, 77791, 12007, 65537, 24593, 85021, 39119, 57301,
  10457, 73009, 44449, 99607, 21283, 63997, 35099, 81031, 17519, 52813,
  29641, 70913, 46021, 93229, 15377, 60689, 38317, 87517, 23071, 54881,
];

// From level 31 on, every block of 10 mixes the difficulties so there are breathers.
const MIX = ['medium', 'hard', 'medium', 'hard', 'hard', 'easy', 'hard', 'medium', 'hard', 'hard'];

// NEVER change these formulas after release: players' boards would change.
const SEED_SALT = 0x5eed1e5;

/** The level with this number (1-based), or null if out of range. */
export function getLevel(id) {
  if (!Number.isInteger(id) || id < 1 || id > LEVEL_COUNT) return null;
  const i = id - 1;
  if (i < FIRST_SEEDS.length) {
    return { id, shape: SHAPE_ORDER[i % SHAPE_ORDER.length], difficulty: i < 10 ? 'easy' : i < 20 ? 'medium' : 'hard', seed: FIRST_SEEDS[i] };
  }
  const seed = subSeed(SEED_SALT, id);
  // every block of 9 levels shows all 9 shapes, in a shuffled order
  const n = SHAPE_ORDER.length, block = Math.floor((id - 31) / n);
  const shape = blockShapes(block)[(id - 31) % n];
  return { id, shape, difficulty: MIX[(id - 31) % MIX.length], seed };
}

function rawBlock(block) { return createRng(subSeed(SEED_SALT ^ 0x9e37, block)).shuffle(SHAPE_ORDER.slice()); }
/** Shuffled shapes for a block; never starts with the shape the previous block ended on. */
function blockShapes(block) {
  const order = rawBlock(block);
  // swapping the first two never changes the last one, so the previous block's last is its raw last
  const prevLast = block === 0 ? SHAPE_ORDER[29 % SHAPE_ORDER.length] : rawBlock(block - 1)[SHAPE_ORDER.length - 1];
  if (order[0] === prevLast) [order[0], order[1]] = [order[1], order[0]];
  return order;
}

export const chapterOf = (id) => Math.floor((id - 1) / CHAPTER_SIZE) + 1;
export const chapterRange = (ch) => [(ch - 1) * CHAPTER_SIZE + 1, Math.min(ch * CHAPTER_SIZE, LEVEL_COUNT)];
