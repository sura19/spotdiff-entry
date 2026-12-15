// scenes.js — the four hunts, in rising difficulty, with their painters.

import { paintMarket, marketDiffs } from './scene-market.js';
import { paintGlasshouse, glasshouseDiffs } from './scene-glasshouse.js';
import { paintHarbour, harbourDiffs } from './scene-harbour.js';
import { paintLibrary, libraryDiffs } from './scene-library.js';

export const SCENES = [
  {
    id: 'market',
    name: 'Pasar Pagi',
    subtitle: 'Morning Market',
    difficulty: 'Easy',
    seconds: 180,
    hints: 3,
    paint: paintMarket,
    diffs: marketDiffs,
    blurb: 'Seven changes among the fruit stalls.',
  },
  {
    id: 'glasshouse',
    name: 'The Glasshouse',
    subtitle: 'Plant Hunter’s Greenhouse',
    difficulty: 'Medium',
    seconds: 210,
    hints: 3,
    paint: paintGlasshouse,
    diffs: glasshouseDiffs,
    blurb: 'Eight changes hiding in the leaves.',
  },
  {
    id: 'harbour',
    name: 'Harbour at Dusk',
    subtitle: 'Boats Coming Home',
    difficulty: 'Hard',
    seconds: 240,
    hints: 2,
    paint: paintHarbour,
    diffs: harbourDiffs,
    blurb: 'Nine changes on the evening tide.',
  },
  {
    id: 'library',
    name: 'The Night Library',
    subtitle: 'After Closing Time',
    difficulty: 'Expert',
    seconds: 270,
    hints: 2,
    paint: paintLibrary,
    diffs: libraryDiffs,
    blurb: 'Ten small changes by moonlight.',
  },
];

export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) || SCENES[0];
}
