// The painted scene: one lighthouse cottage room at night, drawn fresh every
// frame on the canvas — wall, floor, fireplace, window, table, chest, door.

const W = 1280;
const H = 720;
const FLOOR_Y = 560;

/** A warm flicker value in [0, 1] driven by the scene clock. */
function flicker(t, speed, phase) {
  return 0.5 + 0.5 * Math.sin(t * speed + phase) * Math.sin(t * speed * 0.37 + phase * 2);
}

/** The whole room, without the characters or the interface. */
export function drawScene(ctx, state) {
  const t = state.clock;
  drawWall(ctx, t);
  drawWindow(ctx, state, t);
  drawShelf(ctx);
  drawFireplace(ctx, t);
  drawFloor(ctx);
  drawRug(ctx);
  drawTable(ctx, state, t);
  drawChest(ctx, state);
  drawDoor(ctx, state, t);
  if (state.lightning > 0) drawLightningFlash(ctx, state);
}

function drawWall(ctx, t) {
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  g.addColorStop(0, '#1a2440');
  g.addColorStop(0.6, '#27324f');
  g.addColorStop(1, '#3a2f33');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, FLOOR_Y);

  // Wooden beams across the wall.
  ctx.fillStyle = '#241a12';
  ctx.fillRect(0, 96, W, 14);
  ctx.fillRect(0, 300, W, 10);
  ctx.fillRect(210, 0, 14, FLOOR_Y);
  ctx.fillRect(1050, 0, 14, FLOOR_Y);

  // A framed chart of the bay, the room's focal point above the table.
  ctx.fillStyle = '#5a3d22';
  ctx.fillRect(560, 130, 200, 130);
  ctx.fillStyle = '#e8d9a8';
  ctx.fillRect(568, 138, 184, 114);
  ctx.strokeStyle = '#7a6a4a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(580, 230);
  ctx.bezierCurveTo(620, 180, 660, 220, 700, 190);
  ctx.bezierCurveTo(720, 175, 740, 200, 748, 165);
  ctx.stroke();
  ctx.fillStyle = '#33506e';
  ctx.beginPath();
  ctx.moveTo(580, 252);
  ctx.lineTo(752, 252);
  ctx.lineTo(752, 238);
  ctx.lineTo(580, 238);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#8a6a2a';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText('THE BAY — HOME WATER', 592, 200);

  // A hanging oil lamp swaying gently.
  const sway = Math.sin(t * 0.7) * 6;
  ctx.strokeStyle = '#1c130a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(880 + sway, 0);
  ctx.lineTo(880 + sway, 120);
  ctx.stroke();
  ctx.fillStyle = '#3d2c17';
  ctx.beginPath();
  ctx.arc(880 + sway, 132, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f7c95c';
  ctx.beginPath();
  ctx.arc(880 + sway, 136, 8 + flicker(t, 5, 1) * 2, 0, Math.PI * 2);
  ctx.fill();
}

function drawWindow(ctx, state, t) {
  // Round storm window on the left wall.
  const cx = 130;
  const cy = 210;
  const r = 88;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const sky = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  sky.addColorStop(0, '#0a1226');
  sky.addColorStop(1, '#2c3d5e');
  ctx.fillStyle = sky;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Moon, half-hidden by storm cloud.
  ctx.fillStyle = '#e8e4c8';
  ctx.beginPath();
  ctx.arc(cx + 34, cy - 38, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c3d5e';
  ctx.beginPath();
  ctx.arc(cx + 26, cy - 34, 18, 0, Math.PI * 2);
  ctx.fill();
  // Rain streaks, falling.
  ctx.strokeStyle = 'rgba(180, 200, 235, 0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = cx - r + ((i * 53 + t * 260) % (r * 2));
    const y = cy - r + ((i * 97 + t * 420) % (r * 2));
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 5, y + 16);
    ctx.stroke();
  }
  // The sea, heaving below the window.
  ctx.fillStyle = '#16283f';
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + 44);
  for (let x = -r; x <= r; x += 8) {
    ctx.lineTo(cx + x, cy + 44 + Math.sin(x * 0.09 + t * 2.4) * 6);
  }
  ctx.lineTo(cx + r, cy + r);
  ctx.lineTo(cx - r, cy + r);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  // Window frame and crossbars.
  ctx.strokeStyle = '#4a2f1a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
}

function drawShelf(ctx) {
  // A shelf of jars and books above the fireplace.
  ctx.fillStyle = '#3a2415';
  ctx.fillRect(330, 250, 180, 12);
  ctx.fillStyle = '#7a4a2a';
  ctx.fillRect(345, 214, 22, 36);
  ctx.fillRect(375, 206, 22, 44);
  ctx.fillStyle = '#4a7a5a';
  ctx.fillRect(410, 220, 26, 30);
  ctx.fillStyle = '#8a2a2a';
  ctx.fillRect(445, 224, 20, 26);
  ctx.fillStyle = '#2a3a5a';
  ctx.fillRect(475, 218, 16, 32);
}

function drawFireplace(ctx, t) {
  // Stone fireplace on the left, fire burning low.
  ctx.fillStyle = '#5a564e';
  ctx.fillRect(300, 330, 220, 230);
  ctx.fillStyle = '#6e6a60';
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      ctx.fillRect(308 + col * 52 + (row % 2) * 20, 338 + row * 52, 44, 44);
    }
  }
  ctx.fillStyle = '#1c1410';
  ctx.fillRect(360, 420, 100, 140);
  // Fire: three tongues, always moving.
  const fl = flicker(t, 6, 0);
  const fl2 = flicker(t, 7, 2);
  ctx.fillStyle = '#e86a1a';
  ctx.beginPath();
  ctx.moveTo(380, 550);
  ctx.quadraticCurveTo(370, 500 - fl * 22, 392, 478 - fl * 18);
  ctx.quadraticCurveTo(410, 500 - fl2 * 20, 428, 550);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f7c95c';
  ctx.beginPath();
  ctx.moveTo(392, 550);
  ctx.quadraticCurveTo(388, 515 - fl2 * 14, 402, 500 - fl * 12);
  ctx.quadraticCurveTo(416, 518 - fl * 12, 418, 550);
  ctx.closePath();
  ctx.fill();
  // Warm light spilling from the fire.
  const glow = ctx.createRadialGradient(410, 500, 10, 410, 500, 260);
  glow.addColorStop(0, `rgba(247, 160, 60, ${0.20 + fl * 0.08})`);
  glow.addColorStop(1, 'rgba(247, 160, 60, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(120, 260, 580, 300);
}

function drawFloor(ctx) {
  const g = ctx.createLinearGradient(0, FLOOR_Y, 0, H);
  g.addColorStop(0, '#5a3a22');
  g.addColorStop(1, '#3a2415');
  ctx.fillStyle = g;
  ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.lineWidth = 2;
  for (let y = FLOOR_Y + 22; y < H; y += 30) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  for (let x = 60; x < W; x += 130) {
    ctx.beginPath();
    ctx.moveTo(x, FLOOR_Y);
    ctx.lineTo(x - 24, H);
    ctx.stroke();
  }
}

function drawRug(ctx) {
  ctx.fillStyle = '#7a2a2a';
  ctx.beginPath();
  ctx.ellipse(640, 640, 260, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#a8542e';
  ctx.beginPath();
  ctx.ellipse(640, 640, 210, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8a94e';
  ctx.beginPath();
  ctx.ellipse(640, 640, 120, 18, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawTable(ctx, state, t) {
  // The work table, centre-right, holding the brass lantern.
  ctx.fillStyle = '#4a2f1a';
  ctx.fillRect(790, 470, 220, 18);
  ctx.fillRect(806, 488, 16, 72);
  ctx.fillRect(978, 488, 16, 72);
  ctx.fillStyle = '#6a4526';
  ctx.fillRect(790, 470, 220, 8);
  // Papers and a mug on the table.
  ctx.fillStyle = '#e8dcc0';
  ctx.save();
  ctx.translate(830, 462);
  ctx.rotate(-0.12);
  ctx.fillRect(0, 0, 52, 34);
  ctx.restore();
  ctx.fillStyle = '#33506e';
  ctx.fillRect(960, 446, 22, 24);

  // The brass lantern, the heart of the game.
  const lx = 905;
  const ly = 430;
  const lit = state.lanternLit;
  if (lit) {
    const glow = ctx.createRadialGradient(lx, ly, 8, lx, ly, 320);
    glow.addColorStop(0, `rgba(255, 200, 90, ${0.5 + flicker(t, 5, 3) * 0.14})`);
    glow.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 320, ly - 320, 640, 640);
  }
  ctx.fillStyle = '#8a6a2a';
  ctx.beginPath();
  ctx.moveTo(lx - 14, ly - 34);
  ctx.lineTo(lx + 14, ly - 34);
  ctx.lineTo(lx + 8, ly - 46);
  ctx.lineTo(lx - 8, ly - 46);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lit ? '#ffe9a8' : '#3a3a44';
  ctx.fillRect(lx - 20, ly - 34, 40, 34);
  ctx.strokeStyle = '#8a6a2a';
  ctx.lineWidth = 3;
  ctx.strokeRect(lx - 20, ly - 34, 40, 34);
  ctx.beginPath();
  ctx.moveTo(lx - 20, ly - 17);
  ctx.lineTo(lx + 20, ly - 17);
  ctx.stroke();
  if (lit) {
    ctx.fillStyle = '#ffdf6a';
    ctx.beginPath();
    ctx.arc(lx, ly - 18, 6 + flicker(t, 6, 1) * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#6a4a1a';
  ctx.fillRect(lx - 24, ly, 48, 8);
}

function drawChest(ctx, state) {
  // The old sea chest, bottom-left, lid open once searched.
  const x = 150;
  const y = 500;
  ctx.fillStyle = '#4a2f1a';
  ctx.fillRect(x, y, 170, 60);
  ctx.fillStyle = '#6a4526';
  ctx.fillRect(x, y, 170, 12);
  ctx.fillStyle = '#d8a94e';
  ctx.fillRect(x + 78, y + 6, 14, 26);
  ctx.fillRect(x + 10, y + 4, 8, 52);
  ctx.fillRect(x + 152, y + 4, 8, 52);
  if (state.chestOpened) {
    // The lid, swung open and leaning back against the wall behind the chest.
    ctx.save();
    ctx.translate(x + 85, y - 30);
    ctx.rotate(-0.14);
    ctx.fillStyle = '#5a3a22';
    ctx.fillRect(-85, -34, 170, 34);
    ctx.fillStyle = '#6a4526';
    ctx.fillRect(-85, -34, 170, 8);
    ctx.restore();
    ctx.fillStyle = '#1c1410';
    ctx.fillRect(x + 8, y + 2, 154, 20);
  } else {
    ctx.fillStyle = '#5a3a22';
    ctx.fillRect(x, y - 34, 170, 36);
    ctx.fillStyle = '#6a4526';
    ctx.fillRect(x, y - 34, 170, 8);
  }
}

function drawDoor(ctx, state, t) {
  // The storm door, far right, opening onto the night once unlocked.
  const x = 1120;
  const y = 300;
  ctx.fillStyle = '#2a1a10';
  ctx.fillRect(x - 8, y - 8, 120, 268);
  if (state.doorUnlocked) {
    // Open doorway: the black sea and the lantern beam beyond.
    const sky = ctx.createLinearGradient(x, y, x, y + 260);
    sky.addColorStop(0, '#0a1226');
    sky.addColorStop(1, '#1a2c4a');
    ctx.fillStyle = sky;
    ctx.fillRect(x, y, 104, 260);
    if (state.lanternLit) {
      ctx.fillStyle = 'rgba(255, 220, 120, 0.75)';
      ctx.beginPath();
      ctx.moveTo(x + 52, y + 120);
      ctx.lineTo(x + 104, y + 60);
      ctx.lineTo(x + 104, y + 190);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#16283f';
    ctx.fillRect(x, y + 210, 104, 50);
    // The door itself, swung open flat against the wall beside the doorway.
    ctx.fillStyle = '#4a2f1a';
    ctx.fillRect(x + 108, y + 4, 16, 252);
    ctx.fillStyle = '#5a3a22';
    ctx.fillRect(x + 108, y + 4, 16, 8);
    ctx.fillStyle = '#d8a94e';
    ctx.beginPath();
    ctx.arc(x + 118, y + 130, 5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#4a2f1a';
    ctx.fillRect(x, y, 104, 260);
    ctx.fillStyle = '#5a3a22';
    ctx.fillRect(x, y, 104, 10);
    ctx.fillRect(x, y + 86, 104, 8);
    ctx.fillRect(x, y + 172, 104, 8);
    ctx.fillStyle = '#d8a94e';
    ctx.beginPath();
    ctx.arc(x + 88, y + 130, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6a2a';
    ctx.fillRect(x + 84, y + 130, 8, 4);
  }
}

function drawLightningFlash(ctx, state) {
  ctx.fillStyle = `rgba(220, 230, 255, ${state.lightning * 0.14})`;
  ctx.fillRect(0, 0, W, FLOOR_Y);
}
