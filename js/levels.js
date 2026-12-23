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

// Every picture in the game, in the order chapter 1 shows them. Each block of
// PICTURES.length levels shows every picture exactly once, so nothing repeats inside a block.
// FREEZE this list (order included) before the production release: changing it changes boards.
export const PICTURES = [
  'heart', 'teddy', 'lake', 'flower', 'star', 'chef', 'cat', 'duck', 'beach', 'butterfly',
  'owl', 'cupcake', 'astronaut', 'house', 'whale', 'desert', 'strawberry', 'kiteflyer', 'fish', 'penguin',
  'cabin', 'icecream', 'gardener', 'balloon', 'fox', 'apple', 'waterfall', 'painter', 'turtle', 'teapot',
  'doctor', 'rabbit', 'camp', 'umbrella', 'firefighter', 'elephant', 'crown', 'tulips', 'bookworm', 'snail',
  'guitar', 'lighthouse', 'pilot', 'bee', 'rocket', 'blossom', 'scientist', 'sailboat', 'rainbow', 'snowkid',
];
const BACKDROP_COUNT = 8; // = BACKDROPS.length in art.js
const HUES = [0, 35, 70, 150, 200, 250, 300];

// Hand-picked seeds for the first 30 levels (the original tutorial-style ramp).
const FIRST_SEEDS = [
  48271, 91123, 30517, 77791, 12007, 65537, 24593, 85021, 39119, 57301,
  10457, 73009, 44449, 99607, 21283, 63997, 35099, 81031, 17519, 52813,
  29641, 70913, 46021, 93229, 15377, 60689, 38317, 87517, 23071, 54881,
];

// From level 31 on, every run of 10 levels mixes the difficulties so there are breathers.
const MIX = ['medium', 'hard', 'medium', 'hard', 'hard', 'easy', 'hard', 'medium', 'hard', 'hard'];

// NEVER change these formulas after release: players' boards would change.
const SEED_SALT = 0x5eed1e5;

/** The level with this number (1-based), or null if out of range. */
export function getLevel(id) {
  if (!Number.isInteger(id) || id < 1 || id > LEVEL_COUNT) return null;
  const i = id - 1, n = PICTURES.length;
  const block = Math.floor(i / n);
  const shape = blockPictures(block)[i % n];
  const look = lookFor(block, shape);
  if (i < FIRST_SEEDS.length) {
    return { id, shape, look, difficulty: i < 10 ? 'easy' : i < 20 ? 'medium' : 'hard', seed: FIRST_SEEDS[i] };
  }
  return { id, shape, look, difficulty: MIX[(id - 31) % MIX.length], seed: subSeed(SEED_SALT, id) };
}

function rawBlock(block) {
  return block === 0 ? PICTURES.slice() : createRng(subSeed(SEED_SALT ^ 0x9e37, block)).shuffle(PICTURES.slice());
}
/** The pictures of one block in order; never starts with the picture the previous block ended on. */
function blockPictures(block) {
  const order = rawBlock(block);
  // swapping the first two never changes the last one, so the previous block's last is its raw last
  if (block > 0 && order[0] === rawBlock(block - 1)[order.length - 1]) [order[0], order[1]] = [order[1], order[0]];
  return order;
}
/** How a picture looks in a block: block 0 is the original, later blocks mirror it and change its colours. */
function lookFor(block, shape) {
  if (block === 0) return { mirror: false, hue: 0, backdrop: -1 };
  const rng = createRng(subSeed(SEED_SALT ^ 0x10c4, block * 1024 + PICTURES.indexOf(shape)));
  const mirror = rng.chance(0.5);
  const hue = rng.pick(HUES);
  const backdrop = rng.int(0, BACKDROP_COUNT - 1);
  return { mirror, hue, backdrop };
}

export const chapterOf = (id) => Math.floor((id - 1) / CHAPTER_SIZE) + 1;
export const chapterRange = (ch) => [(ch - 1) * CHAPTER_SIZE + 1, Math.min(ch * CHAPTER_SIZE, LEVEL_COUNT)];
