// shots.js — deterministic screenshot states (?shot=cover and friends).
// Every state here is reachable in normal play; the shot only freezes the
// clock and pre-marks finds so the four screenshots are reproducible.

export const SHOTS = {
  // Scene 1 mid-hunt: three rings on both panels, four still hiding.
  cover: {
    sceneIndex: 0,
    foundIds: ['price-sign', 'bunting-flag', 'banana-ripeness'],
    secondsLeft: 134,
    score: 600,
    combo: 3,
    hintsLeft: 2,
  },
  // Scene 2 mid-hunt among the leaves.
  glasshouse: {
    sceneIndex: 1,
    foundIds: ['hanging-planter', 'orchid-blooms', 'watering-can'],
    secondsLeft: 161,
    score: 900,
    combo: 2,
    hintsLeft: 2,
  },
  // Scene 4, the expert hunt, with a hint pulsing on the globe.
  library: {
    sceneIndex: 3,
    foundIds: ['clock-hands', 'moon-phase', 'red-book', 'sleeping-cat', 'lamp-shade'],
    secondsLeft: 108,
    score: 1750,
    combo: 4,
    hintsLeft: 1,
    hintId: 'globe-land',
  },
  // Level select over a harbour hunt: four scenes, stars, progress.
  levels: {
    sceneIndex: 2,
    foundIds: ['sail-stripe', 'missing-gull', 'mast-flag', 'cabin-window'],
    secondsLeft: 187,
    score: 1000,
    combo: 2,
    hintsLeft: 2,
    modal: 'levels',
    progress: {
      unlocked: 4,
      stars: { market: 3, glasshouse: 2, harbour: 1 },
      bestScore: 4200,
    },
  },
};

export function shotFromQuery() {
  const name = new URLSearchParams(location.search).get('shot');
  return name && SHOTS[name] ? { name, ...SHOTS[name] } : null;
}
