// The characters, drawn as readable silhouettes: Mara in her red hooded
// cloak, and Pip the orange cat curled by the fire.

const FLOOR_Y = 560;

/** Mara, walking with a small bob, facing the way she moves. */
export function drawMara(ctx, state) {
  const t = state.clock;
  const x = state.maraX;
  const bob = state.maraWalking ? Math.abs(Math.sin(t * 9)) * 4 : Math.sin(t * 1.6) * 1.5;
  const y = FLOOR_Y - bob;
  const f = state.maraFacing;

  ctx.save();
  ctx.translate(x, y);
  // Shadow.
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 34, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  // Cloak: a red bell shape, the silhouette that reads at a glance.
  ctx.fillStyle = '#a82a2a';
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.quadraticCurveTo(26, -148, 30, -108);
  ctx.lineTo(38, -6);
  ctx.quadraticCurveTo(0, 4, -38, -6);
  ctx.lineTo(-30, -108);
  ctx.quadraticCurveTo(-26, -148, 0, -150);
  ctx.closePath();
  ctx.fill();
  // Cloak shading and clasp.
  ctx.fillStyle = '#7a1e1e';
  ctx.beginPath();
  ctx.moveTo(0, -150);
  ctx.lineTo(10, -60);
  ctx.lineTo(6, -6);
  ctx.lineTo(-6, -6);
  ctx.lineTo(-10, -60);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d8a94e';
  ctx.beginPath();
  ctx.arc(0, -104, 5, 0, Math.PI * 2);
  ctx.fill();
  // Hood and face.
  ctx.fillStyle = '#8a2222';
  ctx.beginPath();
  ctx.arc(0, -158, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(f * 4, -156, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c1410';
  ctx.beginPath();
  ctx.arc(f * 9, -158, 2.2, 0, Math.PI * 2);
  ctx.arc(f * 2, -158, 2.2, 0, Math.PI * 2);
  ctx.fill();
  // A small lantern she carries once the lamp is lit.
  if (state.lanternLit) {
    ctx.fillStyle = '#8a6a2a';
    ctx.fillRect(f * 30, -84, 4, 22);
    ctx.fillStyle = '#ffe9a8';
    ctx.fillRect(f * 26, -84, 12, 16);
    ctx.strokeStyle = '#8a6a2a';
    ctx.lineWidth = 2;
    ctx.strokeRect(f * 26, -84, 12, 16);
  }
  // Walking feet: two boots stepping in turn.
  if (state.maraWalking) {
    const step = Math.sin(t * 9) * 10;
    ctx.fillStyle = '#2a1a10';
    ctx.beginPath();
    ctx.ellipse(-12 + step, -2, 9, 5, 0, 0, Math.PI * 2);
    ctx.ellipse(12 - step, -2, 9, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Pip, the orange cat by the fireplace, tail flicking, eyes following Mara. */
export function drawPip(ctx, state) {
  const t = state.clock;
  const x = 300;
  const y = FLOOR_Y + 18;
  const tail = Math.sin(t * 1.8) * 8;

  ctx.save();
  ctx.translate(x, y);
  // Tail.
  ctx.strokeStyle = '#c86a2a';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-34, -8);
  ctx.quadraticCurveTo(-58, -18, -52 + tail, -40);
  ctx.stroke();
  // Curled body.
  ctx.fillStyle = '#d87a2e';
  ctx.beginPath();
  ctx.ellipse(0, -12, 36, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes.
  ctx.strokeStyle = '#a8541e';
  ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 12 - 6, -28);
    ctx.lineTo(i * 12 - 6, -18);
    ctx.stroke();
  }
  // Head, ears, eyes that watch Mara.
  const look = Math.max(-1, Math.min(1, (state.maraX - x) / 300));
  ctx.fillStyle = '#d87a2e';
  ctx.beginPath();
  ctx.arc(30, -30, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(20, -42);
  ctx.lineTo(24, -56);
  ctx.lineTo(30, -44);
  ctx.closePath();
  ctx.moveTo(32, -44);
  ctx.lineTo(38, -56);
  ctx.lineTo(42, -42);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c1410';
  ctx.beginPath();
  ctx.arc(30 + look * 4, -32, 2.4, 0, Math.PI * 2);
  ctx.arc(38 + look * 4, -32, 2.4, 0, Math.PI * 2);
  ctx.fill();
  // A contented purr shimmer once the lantern is lit.
  if (state.lanternLit) {
    ctx.fillStyle = 'rgba(255, 220, 140, 0.8)';
    ctx.font = '16px Georgia, serif';
    ctx.fillText('~', 44, -52 + Math.sin(t * 2) * 3);
  }
  ctx.restore();
}
