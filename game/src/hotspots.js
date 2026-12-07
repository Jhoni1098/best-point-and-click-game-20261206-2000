// The hotspots: what the player can click, where they sit, what they do.
// Mara walks to a hotspot first, then uses it — walking and using answer
// at once, the way a point and click game should feel.

import { addItem, hasItem } from './state.js';
import { chestLine, doorLine, lanternLine, sayMara, sayPip, WIN_LINE } from './dialogue.js';

/**
 * Each hotspot: an id, a label for the cursor tooltip, a rectangle in canvas
 * coordinates, the floor x Mara walks to, and what happens on arrival.
 */
export const HOTSPOTS = [
  {
    id: 'chest',
    label: 'Sea Chest',
    rect: { x: 140, y: 460, w: 190, h: 100 },
    walkTo: 250,
    verb: 'Open',
    act,
  },
  {
    id: 'lantern',
    label: 'Brass Lantern',
    rect: { x: 872, y: 380, w: 66, h: 90 },
    walkTo: 830,
    verb: 'Light',
    act,
  },
  {
    id: 'door',
    label: 'Storm Door',
    rect: { x: 1112, y: 292, w: 120, h: 268 },
    walkTo: 1060,
    verb: 'Open',
    act,
  },
  {
    id: 'pip',
    label: 'Pip the Cat',
    rect: { x: 250, y: 500, w: 110, h: 78 },
    walkTo: 380,
    verb: 'Pet',
    act,
  },
];

function act(state, id, sfx) {
  if (id === 'chest') return actChest(state, sfx);
  if (id === 'lantern') return actLantern(state, sfx);
  if (id === 'door') return actDoor(state, sfx);
  if (id === 'pip') return actPip(state, sfx);
  return false;
}

function actChest(state, sfx) {
  if (!state.chestOpened) {
    state.chestOpened = true;
    addItem(state, 'key');
    addItem(state, 'oil');
    sayMara(state, chestLine(state));
    sfx('pickup');
    return true;
  }
  sayMara(state, chestLine(state));
  return true;
}

function actLantern(state, sfx) {
  if (state.lanternLit) {
    sayMara(state, lanternLine(state));
    return true;
  }
  if (state.selected === 'oil') {
    state.lanternLit = true;
    state.selected = null;
    state.hint = 'The lantern burns. Now the storm door — the brass key should turn it.';
    sayMara(state, 'You pour the firefly oil in and strike the flint. The wick catches — warm gold light fills the room!');
    sfx('light');
    checkWin(state, sfx);
    return true;
  }
  sayMara(state, lanternLine(state));
  state.wrongTries += 1;
  return true;
}

function actDoor(state, sfx) {
  if (state.won) {
    sayMara(state, doorLine(state));
    return true;
  }
  if (state.selected === 'key') {
    state.doorUnlocked = true;
    state.selected = null;
    state.hint = 'The door is unlocked. The beam is ready — open it and let the light out.';
    sayMara(state, 'The brass key turns with a heavy click. The storm door is unlocked!');
    sfx('unlock');
    checkWin(state, sfx);
    return true;
  }
  if (!hasItem(state, 'key')) {
    sayMara(state, doorLine(state));
    state.wrongTries += 1;
    return true;
  }
  sayMara(state, 'The key is in my pocket, but the lantern is still dark. Light first — Father always said so.');
  return true;
}

function actPip(state, sfx) {
  state.pettedPip = true;
  sayPip(state);
  sfx('pet');
  return true;
}

/** The win lands when the lantern burns and the door stands unlocked. */
function checkWin(state, sfx) {
  if (state.lanternLit && state.doorUnlocked && !state.won) {
    state.won = true;
    state.hint = 'You win! Press R to play again.';
    sayMara(state, WIN_LINE);
    sfx('win');
  }
}

/** The hotspot under a canvas point, or null. */
export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    const r = h.rect;
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return h;
  }
  return null;
}

/** Draw the sparkle that marks each hotspot as usable, and its label. */
export function drawHotspots(ctx, state, hoverId) {
  const t = state.clock;
  for (const h of HOTSPOTS) {
    const r = h.rect;
    const cx = r.x + r.w / 2;
    const cy = r.y - 14;
    const pulse = 0.6 + 0.4 * Math.sin(t * 2.4 + r.x);
    // A small gold star that breathes, so the spot reads as clickable.
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = `rgba(255, 214, 110, ${0.55 + pulse * 0.4})`;
    const s = 5 + pulse * 2;
    ctx.fillRect(-s, -s, s * 2, s * 2);
    ctx.restore();
    if (hoverId === h.id) {
      ctx.strokeStyle = 'rgba(255, 214, 110, 0.95)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.strokeRect(r.x - 4, r.y - 4, r.w + 8, r.h + 8);
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(16, 20, 34, 0.9)';
      const label = `${h.verb} — ${h.label}`;
      ctx.font = '600 15px Georgia, serif';
      const w = ctx.measureText(label).width + 18;
      ctx.fillRect(cx - w / 2, r.y - 34, w, 24);
      ctx.fillStyle = '#f4e3b2';
      ctx.textAlign = 'center';
      ctx.fillText(label, cx, r.y - 17);
      ctx.textAlign = 'left';
    }
  }
}
