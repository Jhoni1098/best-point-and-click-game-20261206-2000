// Boot and game loop for The Lantern Keeper's Last Night.
// Click a hotspot and Mara walks over and uses it; click an inventory
// object to select it, then click where it belongs. Tab cycles hotspots,
// Enter uses the focused one, 1/2 pick an inventory object, R restarts.

import { applyStage, createState, dialogueDone, setDialogue, tickDialogue } from './state.js';
import { drawScene } from './scene.js';
import { drawMara, drawPip } from './characters.js';
import { HOTSPOTS, drawHotspots, hotspotAt } from './hotspots.js';
import { drawInventory, slotAt } from './inventory.js';
import { OPENING_LINE, sayMara } from './dialogue.js';
import { playEffect } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');
const statusEl = document.getElementById('status');

const W = 1280;
const H = 720;
const DIALOGUE_Y = 566;
const DIALOGUE_H = 82;

let state = createState();
let hoverHotspot = null;
let focusIndex = -1;
let lastTime = 0;
let lastSpoken = '';

const params = new URLSearchParams(window.location.search);
applyStage(state, params.get('stage'));
if (!state.dialogue.text) setDialogue(state, 'Mara', OPENING_LINE);

/** Convert a mouse event to canvas coordinates (the canvas scales to fit). */
function toCanvas(event) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - r.left) / r.width) * W,
    y: ((event.clientY - r.top) / r.height) * H,
  };
}

function announce(text) {
  if (text !== lastSpoken) {
    lastSpoken = text;
    statusEl.textContent = text;
  }
}

function sfx(name) {
  playEffect(name);
}

/** Send Mara walking to a floor x, then run the action when she arrives. */
function walkAndUse(targetX, action) {
  state.maraTargetX = Math.max(60, Math.min(1220, targetX));
  state.maraFacing = state.maraTargetX >= state.maraX ? 1 : -1;
  state.pendingAction = action;
}

function clickHotspot(h) {
  sfx('click');
  walkAndUse(h.walkTo, () => h.act(state, h.id, sfx));
}

canvas.addEventListener('click', (event) => {
  const p = toCanvas(event);
  // Finish typing the dialogue first, if it is still typing.
  if (!dialogueDone(state)) {
    state.dialogue.shown = state.dialogue.text.length;
    return;
  }
  const slot = slotAt(state, p.x, p.y);
  if (slot >= 0) {
    const id = state.inventory[slot];
    state.selected = state.selected === id ? null : id;
    state.hint = state.selected
      ? `Holding the ${id === 'key' ? 'Brass Key' : 'Firefly Oil'} — click where it belongs.`
      : 'Click the sea chest, the lantern, or the storm door. Tab cycles them.';
    sfx('click');
    return;
  }
  const h = hotspotAt(p.x, p.y);
  if (h) {
    clickHotspot(h);
    return;
  }
  // Clicking the floor just walks Mara there.
  walkAndUse(p.x, null);
});

canvas.addEventListener('mousemove', (event) => {
  const p = toCanvas(event);
  const h = hotspotAt(p.x, p.y);
  hoverHotspot = h;
  focusIndex = h ? HOTSPOTS.indexOf(h) : focusIndex;
  canvas.style.cursor = h ? 'pointer' : 'default';
  if (h) {
    tooltip.hidden = false;
    tooltip.textContent = `${h.verb} — ${h.label}`;
    // Keep the label on screen when the hotspot is near the right edge.
    const left = Math.min(event.clientX, window.innerWidth - 190);
    const top = Math.min(event.clientY, window.innerHeight - 60);
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  } else {
    tooltip.hidden = true;
  }
});

canvas.addEventListener('mouseleave', () => {
  hoverHotspot = null;
  tooltip.hidden = true;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Tab') {
    event.preventDefault();
    focusIndex = (focusIndex + (event.shiftKey ? HOTSPOTS.length - 1 : 1)) % HOTSPOTS.length;
    hoverHotspot = HOTSPOTS[focusIndex];
    const r = HOTSPOTS[focusIndex].rect;
    tooltip.hidden = false;
    tooltip.textContent = `${HOTSPOTS[focusIndex].verb} — ${HOTSPOTS[focusIndex].label}`;
    tooltip.style.left = `${r.x + r.w / 2 + canvas.getBoundingClientRect().left}px`;
    tooltip.style.top = `${r.y + canvas.getBoundingClientRect().top}px`;
  } else if (event.key === 'Enter' || event.key === ' ') {
    if (focusIndex >= 0) {
      event.preventDefault();
      clickHotspot(HOTSPOTS[focusIndex]);
    }
  } else if (event.key === '1' || event.key === '2') {
    const i = Number(event.key) - 1;
    if (state.inventory[i]) {
      state.selected = state.selected === state.inventory[i] ? null : state.inventory[i];
      sfx('click');
    }
  } else if (event.key === 'Escape') {
    state.selected = null;
  } else if (event.key === 'r' || event.key === 'R') {
    state = createState();
    setDialogue(state, 'Mara', OPENING_LINE);
    hoverHotspot = null;
    focusIndex = -1;
  }
});

function update(dt) {
  state.clock += dt;
  tickDialogue(state);
  // Lightning strikes at random, roughly every nine seconds.
  if (state.lightning > 0) state.lightning = Math.max(0, state.lightning - dt * 2.2);
  else if (Math.random() < dt / 9) state.lightning = 1;
  // Mara walks toward her target, then the queued action runs.
  const dx = state.maraTargetX - state.maraX;
  if (Math.abs(dx) > 4) {
    state.maraWalking = true;
    state.maraX += Math.sign(dx) * Math.min(Math.abs(dx), 260 * dt);
    state.maraFacing = Math.sign(dx);
  } else {
    state.maraWalking = false;
    state.maraX = state.maraTargetX;
    if (state.pendingAction) {
      const action = state.pendingAction;
      state.pendingAction = null;
      action();
    }
  }
  announce(`${state.dialogue.speaker}: ${state.dialogue.text}`);
}

function drawDialogue() {
  const d = state.dialogue;
  ctx.fillStyle = 'rgba(12, 16, 28, 0.92)';
  ctx.fillRect(24, DIALOGUE_Y, 1232, DIALOGUE_H);
  ctx.strokeStyle = '#d8a94e';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, DIALOGUE_Y, 1232, DIALOGUE_H);
  ctx.fillStyle = '#ffd66e';
  ctx.font = '700 17px Georgia, serif';
  ctx.fillText(d.speaker, 44, DIALOGUE_Y + 28);
  ctx.fillStyle = '#f4e3b2';
  ctx.font = '17px Georgia, serif';
  ctx.fillText(d.text.slice(0, d.shown), 44, DIALOGUE_Y + 56);
  if (dialogueDone(state)) {
    ctx.fillStyle = 'rgba(244, 227, 178, 0.6)';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText('click to continue', 1232, DIALOGUE_Y + 28);
    ctx.textAlign = 'left';
  }
}

function drawTitle() {
  ctx.fillStyle = 'rgba(12, 16, 28, 0.85)';
  ctx.fillRect(340, 8, 600, 40);
  ctx.strokeStyle = '#d8a94e';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(340, 8, 600, 40);
  ctx.fillStyle = '#f4e3b2';
  ctx.font = '700 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText("The Lantern Keeper's Last Night", 640, 35);
  ctx.textAlign = 'left';
}

function drawWin() {
  ctx.fillStyle = 'rgba(10, 14, 26, 0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffd66e';
  ctx.font = '700 52px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LIGHT IS LIT', 640, 300);
  ctx.fillStyle = '#f4e3b2';
  ctx.font = '21px Georgia, serif';
  ctx.fillText('The beam sweeps the sea — the ships will find the shore tonight.', 640, 348);
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Press R to play again.', 640, 396);
  ctx.textAlign = 'left';
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastTime) / 1000 || 0);
  lastTime = now;
  update(dt);
  drawScene(ctx, state);
  drawHotspots(ctx, state, hoverHotspot ? hoverHotspot.id : null);
  drawPip(ctx, state);
  drawMara(ctx, state);
  drawDialogue();
  drawInventory(ctx, state);
  drawTitle();
  if (state.won) drawWin();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
