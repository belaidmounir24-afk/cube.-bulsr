import { ParticlePool } from './particles';
import { GameMode, LinguaLevel, SimulationState } from './types';
import { getWordImage } from './visualAssets';

export interface FloatingFeedback {
  text: string;
  x: number;
  y: number;
  color: string;
  life: number;
  maxLife: number;
}

export interface LinguaTrailSample {
  x: number;
  y: number;
}

export interface LinguaRenderState {
  sim: SimulationState;
  level: LinguaLevel;
  gameMode: GameMode;
  particles: ParticlePool;
  trail: LinguaTrailSample[];
  popups: FloatingFeedback[];
  trauma: number;
  timeSec: number;
}

export function renderLinguaCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: LinguaRenderState,
): void {
  const { sim, level, gameMode, particles, trail, popups, trauma, timeSec } =
    state;
  const p = sim.player;
  const groundY = Math.round(height * 0.78);

  // 128 BPM subtle grid pulse
  const beatPhase = (timeSec * (128 / 60)) % 1;
  const beatPulse = Math.pow(1 - beatPhase, 3);

  const shakeMag = trauma * trauma * 12;
  const shakeX = shakeMag > 0.1 ? (Math.random() * 2 - 1) * shakeMag : 0;
  const shakeY = shakeMag > 0.1 ? (Math.random() * 2 - 1) * shakeMag : 0;

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // Deep slate canvas
  ctx.fillStyle = '#0B1120';
  ctx.fillRect(0, 0, width, height);

  // Scrolling background grid
  const gridStep = 48;
  ctx.strokeStyle = `rgba(56, 189, 248, ${(0.055 + beatPulse * 0.045).toFixed(3)})`;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = -sim.bgOffset; x < width; x += gridStep) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, groundY);
  }
  for (let y = groundY % gridStep; y < groundY; y += gridStep) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  // Neon ground plane & horizon line
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(0, groundY, width, height - groundY);

  ctx.fillStyle = level.color;
  ctx.fillRect(0, groundY - 1, width, 3 + beatPulse * 1.5);

  // Pooled expanding Pulse Rings
  for (let i = 0; i < particles.rings.length; i++) {
    const r = particles.rings[i];
    if (!r.active) continue;
    const progress = 1 - r.life / r.maxLife;
    const radius = r.startRadius + progress * (r.maxRadius - r.startRadius);
    ctx.strokeStyle = r.color;
    ctx.globalAlpha = Math.max(0, 1 - progress);
    ctx.lineWidth = Math.max(1, r.lineWidth * (1 - progress * 0.5));
    ctx.beginPath();
    ctx.arc(r.x, groundY + r.y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Word cards (identical neutral visual frame to enforce reading/recognition)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < sim.words.length; i++) {
    const w = sim.words[i];
    const wy = groundY + w.offsetY;

    ctx.fillStyle = '#1E293B';
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.roundRect(w.x, wy, w.w, w.h, gameMode === 'visual' ? 10 : 8);
    ctx.fill();
    ctx.stroke();

    if (gameMode === 'visual') {
      // Inner dark illustration plate
      const stagePad = 6;
      const stageH = 48;
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.roundRect(
        w.x + stagePad,
        wy + stagePad,
        w.w - stagePad * 2,
        stageH,
        6,
      );
      ctx.fill();

      const img = getWordImage(w.img, w.imgUrl);
      if (img && img.complete && img.naturalWidth > 0) {
        const iconSize = 40;
        const iconX = w.x + (w.w - iconSize) / 2;
        const iconY = wy + stagePad + (stageH - iconSize) / 2;
        ctx.drawImage(img, iconX, iconY, iconSize, iconSize);
      }

      ctx.font = '700 15px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(w.text, w.x + w.w / 2, wy + stagePad + stageH + 15);
    } else {
      ctx.font = '700 17px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillStyle = '#F8FAFC';
      ctx.fillText(w.text, w.x + w.w / 2, wy + w.h / 2 + 1);
    }
  }

  // Cube trail
  for (let i = 0; i < trail.length; i++) {
    const t = trail[i];
    const ratio = (i + 1) / trail.length;
    const s = p.size * 0.72 * ratio;
    ctx.fillStyle = level.color;
    ctx.globalAlpha = ratio * 0.28;
    ctx.fillRect(t.x - s / 2, groundY + t.y - s / 2, s, s);
  }
  ctx.globalAlpha = 1;

  // Player Cube
  const playerCenterX = p.x + p.size / 2;
  const playerCenterY = groundY + p.bottomOffsetY - p.size / 2;

  ctx.save();
  ctx.translate(playerCenterX, playerCenterY);
  ctx.rotate(p.visualAngleRad);
  ctx.scale(p.scaleX, p.scaleY);

  const half = p.size / 2;
  ctx.fillStyle = level.color;
  ctx.fillRect(-half, -half, p.size, p.size);

  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(-half + 1, -half + 1, p.size - 2, p.size - 2);

  // Geometric eye facing right
  ctx.fillStyle = '#082F49';
  ctx.fillRect(4, -6, 7, 7);
  ctx.restore();

  // Pooled particles
  for (let i = 0; i < particles.items.length; i++) {
    const pt = particles.items[i];
    if (!pt.active) continue;
    ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
    ctx.fillStyle = pt.color;
    ctx.fillRect(pt.x - pt.size / 2, groundY + pt.y - pt.size / 2, pt.size, pt.size);
  }
  ctx.globalAlpha = 1;

  // Floating feedback text (+10, -1 Vie)
  ctx.font = '700 15px "JetBrains Mono", monospace';
  for (let i = 0; i < popups.length; i++) {
    const pop = popups[i];
    const alpha = Math.max(0, pop.life / pop.maxLife);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x, groundY + pop.y);
  }
  ctx.globalAlpha = 1;

  ctx.restore();
}
