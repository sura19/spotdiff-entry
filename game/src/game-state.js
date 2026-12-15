// game-state.js — one hunt's state: timer, score, combo, hints, progress.

const STORAGE_KEY = 'pasar-pagi-twins-v1';
const COMBO_WINDOW_MS = 12000;
export const WRONG_PENALTY_SECONDS = 5;

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { unlocked: 1, stars: {}, bestScore: 0, ...JSON.parse(raw) };
  } catch { /* private mode: play without saving */ }
  return { unlocked: 1, stars: {}, bestScore: 0 };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch { /* saving is a bonus, never a blocker */ }
}

/** Fresh state for one scene hunt. */
export function newHunt(scene, sceneIndex) {
  return {
    scene,
    sceneIndex,
    found: new Set(),
    secondsLeft: scene.seconds,
    score: 0,
    combo: 1,
    lastFindAt: 0,
    mistakes: 0,
    hintsLeft: scene.hints,
    hintTarget: null,
    hintUntil: 0,
    status: 'playing', // playing | paused | complete | gameover
    crosshair: { x: 280, y: 260, panel: 0, visible: false },
    effects: [], // {kind: 'ring'|'wrong'|'float', x, y, born, text}
  };
}

export function remainingCount(hunt) {
  return hunt.scene.diffs.length - hunt.found.size;
}

/** The unfound difference nearest a point, if the click is close enough. */
export function differenceAt(hunt, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const diff of hunt.scene.diffs) {
    if (hunt.found.has(diff.id)) continue;
    const distance = Math.hypot(diff.x - x, diff.y - y);
    if (distance <= diff.r + 12 && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  return best;
}

/** Register a correct find; returns the points earned. */
export function registerFind(hunt, diff, now) {
  hunt.found.add(diff.id);
  hunt.combo = now - hunt.lastFindAt <= COMBO_WINDOW_MS && hunt.lastFindAt > 0
    ? Math.min(hunt.combo + 1, 5)
    : 1;
  hunt.lastFindAt = now;
  const points = 100 * hunt.combo;
  hunt.score += points;
  if (hunt.hintTarget === diff.id) hunt.hintTarget = null;
  return points;
}

/** Register a wrong click: time penalty and the combo breaks. */
export function registerMistake(hunt) {
  hunt.mistakes += 1;
  hunt.combo = 1;
  hunt.lastFindAt = 0;
  hunt.secondsLeft = Math.max(0, hunt.secondsLeft - WRONG_PENALTY_SECONDS);
}

/** Spend a hint on a random unfound difference; returns it or null. */
export function spendHint(hunt, now) {
  if (hunt.hintsLeft <= 0 || hunt.status !== 'playing') return null;
  const open = hunt.scene.diffs.filter((diff) => !hunt.found.has(diff.id));
  if (!open.length) return null;
  const diff = open[Math.floor(Math.random() * open.length)];
  hunt.hintsLeft -= 1;
  hunt.hintTarget = diff.id;
  hunt.hintUntil = now + 3200;
  return diff;
}

/** Stars for a finished hunt: speed and accuracy both count. */
export function starsFor(hunt) {
  const timeRatio = hunt.secondsLeft / hunt.scene.seconds;
  if (timeRatio > 0.35 && hunt.mistakes <= 2) return 3;
  if (timeRatio > 0.15 && hunt.mistakes <= 5) return 2;
  return 1;
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
