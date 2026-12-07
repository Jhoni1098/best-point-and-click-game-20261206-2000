// The inventory strip: two slots at the bottom of the screen, drawn as a
// wooden bar with the objects the player carries. Click an object to select
// it, click it again (or press Esc) to put it away.

import { ITEMS } from './state.js';

const STRIP_Y = 648;
const STRIP_H = 72;
const SLOT = 56;

/** The on-screen rectangle of an inventory slot, by its index. */
export function slotRect(index) {
  return { x: 24 + index * (SLOT + 12), y: STRIP_Y + 8, w: SLOT, h: SLOT };
}

/** Which inventory slot, if any, a canvas point falls in. */
export function slotAt(state, x, y) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

export function drawInventory(ctx, state) {
  // The wooden strip.
  ctx.fillStyle = '#2a1a10';
  ctx.fillRect(0, STRIP_Y, 1280, STRIP_H);
  ctx.fillStyle = '#4a2f1a';
  ctx.fillRect(0, STRIP_Y, 1280, 4);

  if (state.inventory.length === 0) {
    ctx.fillStyle = 'rgba(244, 227, 178, 0.55)';
    ctx.font = 'italic 15px Georgia, serif';
    ctx.fillText('Empty — something in this room will help. Try the sea chest.', 220, STRIP_Y + 42);
  }

  state.inventory.forEach((id, i) => {
    const r = slotRect(i);
    const selected = state.selected === id;
    ctx.fillStyle = selected ? '#6a4a1a' : '#1c1410';
    ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = selected ? '#ffd66e' : '#8a6a2a';
    ctx.lineWidth = selected ? 3 : 2;
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    drawItemIcon(ctx, id, r.x + r.w / 2, r.y + r.h / 2 - 4);
    ctx.fillStyle = selected ? '#ffe9a8' : '#f4e3b2';
    ctx.font = '12px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[id].name, r.x + r.w / 2, r.y + r.h - 6);
    ctx.textAlign = 'left';
  });

  // The hint line, bottom right.
  ctx.fillStyle = 'rgba(244, 227, 178, 0.75)';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(state.hint, 1256, STRIP_Y + 42);
  ctx.textAlign = 'left';
}

/** Each object drawn as its own little icon — no image files needed. */
export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  if (id === 'key') {
    ctx.strokeStyle = '#d8a94e';
    ctx.fillStyle = '#d8a94e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-8, 0, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(18, 0);
    ctx.stroke();
    ctx.fillRect(12, 0, 4, 8);
    ctx.fillRect(18, 0, 4, 6);
  } else if (id === 'oil') {
    ctx.fillStyle = '#7ac74a';
    ctx.beginPath();
    ctx.moveTo(-7, -4);
    ctx.lineTo(7, -4);
    ctx.lineTo(10, 10);
    ctx.lineTo(-10, 10);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#c8a86a';
    ctx.fillRect(-4, -12, 8, 8);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(-3, 2, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
