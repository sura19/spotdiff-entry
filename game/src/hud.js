// hud.js — header counter, timer bar, progress dots, toast and modals.

import { SCENES } from './scenes.js';
import { remainingCount, formatClock } from './game-state.js';

const el = (id) => document.getElementById(id);

export function renderHud(hunt) {
  const left = remainingCount(hunt);
  el('scene-subtitle').textContent =
    `Scene ${hunt.sceneIndex + 1} · ${hunt.scene.name} · ${hunt.scene.difficulty}`;
  el('left-count').textContent = left === 1 ? '1 LEFT' : `${left} LEFT`;
  el('found-count').textContent = `${hunt.found.size} of ${hunt.scene.diffs.length} found`;
  el('timer').textContent = formatClock(hunt.secondsLeft);
  el('score').textContent = hunt.score.toLocaleString('en-US');
  el('combo').textContent = `×${hunt.combo}`;
  el('hint-count').textContent = hunt.hintsLeft;
  const bar = el('timer-bar');
  bar.style.width = `${Math.max(0, (hunt.secondsLeft / hunt.scene.seconds) * 100)}%`;
  bar.classList.toggle('low', hunt.secondsLeft <= 30);
  el('timer').parentElement.classList.toggle('danger', hunt.secondsLeft <= 30);
  const dots = el('progress-dots');
  dots.innerHTML = hunt.scene.diffs
    .map((diff) => `<span class="dot${hunt.found.has(diff.id) ? ' found' : ''}">✓</span>`)
    .join('');
}

let toastTimer = 0;
export function showToast(html, ms = 2200) {
  const toast = el('toast');
  toast.innerHTML = html;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), ms);
}

export function hideModal() {
  el('modal').classList.add('hidden');
  el('modal-card').innerHTML = '';
}

function showModal(html) {
  el('modal-card').innerHTML = html;
  el('modal').classList.remove('hidden');
  return el('modal-card');
}

function starRow(stars) {
  return '★'.repeat(stars) + '☆'.repeat(3 - stars);
}

/** Level select: a live thumbnail of each scene, stars and locks. */
export function showLevels(progress, currentIndex, onPick, onClose) {
  const card = showModal(`
    <h2>Choose your hunt</h2>
    <p>Four scenes, rising difficulty — ${SCENES.reduce((n, s) => n + s.diffs.length, 0)} differences in all.
       Best score so far: <b>${progress.bestScore.toLocaleString('en-US')}</b></p>
    <div class="level-grid"></div>
    <div class="modal-buttons"><button class="secondary" data-act="close">Back to the hunt</button></div>`);
  const grid = card.querySelector('.level-grid');
  SCENES.forEach((scene, index) => {
    const locked = index >= progress.unlocked;
    const button = document.createElement('button');
    button.className = `level-card${locked ? ' locked' : ''}${index === currentIndex ? ' current' : ''}`;
    button.innerHTML = `
      <canvas width="560" height="520"></canvas>
      <h3>${index + 1}. ${scene.name}</h3>
      <p>${scene.difficulty} · ${scene.diffs.length} differences</p>
      <div class="stars">${locked ? '🔒 locked' : starRow(progress.stars[scene.id] || 0)}</div>`;
    const thumb = button.querySelector('canvas').getContext('2d');
    scene.paint(thumb, 0, new Set());
    button.addEventListener('click', () => {
      if (locked) {
        showToast('Finish the scene before this one to unlock it.');
        return;
      }
      onPick(index);
    });
    grid.appendChild(button);
  });
  card.querySelector('[data-act="close"]').addEventListener('click', onClose);
}

export function showPause(onResume, onRestart, onLevels) {
  const card = showModal(`
    <h2>Paused</h2>
    <p>The market waits. Take a breath — the clock is stopped.</p>
    <div class="modal-buttons">
      <button data-act="resume">Resume</button>
      <button class="secondary" data-act="restart">Restart scene</button>
      <button class="secondary" data-act="levels">Levels</button>
    </div>`);
  card.querySelector('[data-act="resume"]').addEventListener('click', onResume);
  card.querySelector('[data-act="restart"]').addEventListener('click', onRestart);
  card.querySelector('[data-act="levels"]').addEventListener('click', onLevels);
}

export function showComplete(hunt, stars, hasNext, onNext, onReplay, onLevels) {
  const card = showModal(`
    <h2>${hunt.scene.name} — solved!</h2>
    <div class="big-stars">${starRow(stars)}</div>
    <p>All ${hunt.scene.diffs.length} differences found with ${formatClock(hunt.secondsLeft)} to spare
       · ${hunt.mistakes} wrong click${hunt.mistakes === 1 ? '' : 's'} · score <b>${hunt.score.toLocaleString('en-US')}</b></p>
    <div class="modal-buttons">
      ${hasNext ? '<button data-act="next">Next scene →</button>' : '<button data-act="next">You finished every scene!</button>'}
      <button class="secondary" data-act="replay">Replay</button>
      <button class="secondary" data-act="levels">Levels</button>
    </div>`);
  card.querySelector('[data-act="next"]').addEventListener('click', onNext);
  card.querySelector('[data-act="replay"]').addEventListener('click', onReplay);
  card.querySelector('[data-act="levels"]').addEventListener('click', onLevels);
}

export function showGameOver(hunt, onRetry, onLevels) {
  const left = remainingCount(hunt);
  const card = showModal(`
    <h2>Time's up!</h2>
    <p>${left} difference${left === 1 ? '' : 's'} still hiding in ${hunt.scene.name}.
       Score <b>${hunt.score.toLocaleString('en-US')}</b> — the twins win this round.</p>
    <div class="modal-buttons">
      <button data-act="retry">Try again</button>
      <button class="secondary" data-act="levels">Levels</button>
    </div>`);
  card.querySelector('[data-act="retry"]').addEventListener('click', onRetry);
  card.querySelector('[data-act="levels"]').addEventListener('click', onLevels);
}
