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

function renderThemeBackdrop(
  ctx: CanvasRenderingContext2D,
  width: number,
  groundY: number,
  level: LinguaLevel,
  timeSec: number,
): void {
  const grad = ctx.createLinearGradient(0, 0, 0, groundY);
  const topTintMap: Record<LinguaLevel['themeBg'], string> = {
    'kitchen-bg': 'rgba(56, 189, 248, 0.08)',
    'park-bg': 'rgba(168, 85, 247, 0.09)',
    'forest-bg': 'rgba(16, 185, 129, 0.09)',
    'city-bg': 'rgba(245, 158, 11, 0.09)',
    'sky-bg': 'rgba(14, 165, 233, 0.11)',
    'abstract-bg': 'rgba(236, 72, 153, 0.09)',
    'home-bg': 'rgba(251, 146, 60, 0.09)',
    'wardrobe-bg': 'rgba(139, 92, 246, 0.09)',
  };
  grad.addColorStop(0, topTintMap[level.themeBg]);
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, groundY);

  if (level.themeBg === 'kitchen-bg') {
    // Subtle subway-tile backsplash strip along lower kitchen wall
    const tileW = 48;
    const tileH = 24;
    const wallTop = Math.max(0, groundY - tileH * 5);
    const offset = (timeSec * 30) % tileW;
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let row = 0; row <= 5; row++) {
      const y = wallTop + row * tileH;
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      const stagger = row % 2 === 0 ? 0 : tileW / 2;
      for (let x = -offset - stagger; x < width + tileW; x += tileW) {
        if (row < 5) {
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + tileH);
        }
      }
    }
    ctx.stroke();

    // Countertop silhouette strip
    ctx.fillStyle = 'rgba(56, 189, 248, 0.07)';
    ctx.fillRect(0, groundY - 12, width, 12);

    // Parallax hanging pendant lamps & shelves
    const period = 320;
    const scroll = (timeSec * 36) % period;
    for (let baseX = -scroll; baseX < width + period; baseX += period) {
      // Pendant lamp
      const lampX = baseX + 90;
      const cordH = Math.min(72, groundY * 0.2);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.14)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(lampX, 0);
      ctx.lineTo(lampX, cordH);
      ctx.stroke();

      ctx.fillStyle = 'rgba(56, 189, 248, 0.11)';
      ctx.beginPath();
      ctx.moveTo(lampX - 18, cordH + 16);
      ctx.lineTo(lampX + 18, cordH + 16);
      ctx.lineTo(lampX + 8, cordH);
      ctx.lineTo(lampX - 8, cordH);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(186, 230, 253, 0.09)';
      ctx.beginPath();
      ctx.ellipse(lampX, cordH + 22, 26, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Floating kitchen shelf + jar/mug outlines
      const shelfY = Math.round(groundY * 0.56);
      const shelfX = baseX + 190;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.09)';
      ctx.fillRect(shelfX, shelfY, 92, 5);
      // Tall jar
      ctx.fillRect(shelfX + 14, shelfY - 24, 16, 24);
      ctx.fillRect(shelfX + 16, shelfY - 28, 12, 4);
      // Mug
      ctx.fillRect(shelfX + 46, shelfY - 16, 15, 16);
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.11)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(shelfX + 62, shelfY - 8, 5, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
    }
    return;
  }

  if (level.themeBg === 'park-bg') {
    // Far rolling hills
    const hillPeriod = 440;
    const farScroll = (timeSec * 18) % hillPeriod;
    ctx.fillStyle = 'rgba(168, 85, 247, 0.075)';
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    for (let x = -farScroll; x <= width + hillPeriod; x += hillPeriod) {
      ctx.quadraticCurveTo(x + hillPeriod * 0.25, groundY - 95, x + hillPeriod * 0.5, groundY - 36);
      ctx.quadraticCurveTo(x + hillPeriod * 0.75, groundY + 12, x + hillPeriod, groundY - 40);
    }
    ctx.lineTo(width, groundY);
    ctx.closePath();
    ctx.fill();

    // Mid parallax park trees, lamp posts, and benches
    const period = 300;
    const midScroll = (timeSec * 38) % period;
    for (let baseX = -midScroll; baseX < width + period; baseX += period) {
      // Rounded park tree
      const treeX = baseX + 75;
      ctx.fillStyle = 'rgba(168, 85, 247, 0.11)';
      ctx.fillRect(treeX - 5, groundY - 56, 10, 56);
      ctx.beginPath();
      ctx.arc(treeX, groundY - 78, 34, 0, Math.PI * 2);
      ctx.arc(treeX - 22, groundY - 64, 22, 0, Math.PI * 2);
      ctx.arc(treeX + 22, groundY - 64, 22, 0, Math.PI * 2);
      ctx.fill();

      // Park lamp post
      const postX = baseX + 185;
      ctx.fillStyle = 'rgba(192, 132, 252, 0.13)';
      ctx.fillRect(postX - 2, groundY - 92, 4, 92);
      ctx.beginPath();
      ctx.arc(postX, groundY - 96, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(216, 180, 254, 0.08)';
      ctx.beginPath();
      ctx.arc(postX, groundY - 96, 20, 0, Math.PI * 2);
      ctx.fill();

      // Park bench silhouette
      const benchX = baseX + 215;
      ctx.fillStyle = 'rgba(168, 85, 247, 0.1)';
      ctx.fillRect(benchX, groundY - 22, 46, 4);
      ctx.fillRect(benchX + 2, groundY - 14, 42, 4);
      ctx.fillRect(benchX + 6, groundY - 18, 4, 18);
      ctx.fillRect(benchX + 36, groundY - 18, 4, 18);
    }
    return;
  }

  if (level.themeBg === 'forest-bg') {
    // forest-bg: dual-layer pine tree silhouettes + subtle drifting fireflies
    const farPeriod = 260;
    const farScroll = (timeSec * 18) % farPeriod;
    ctx.fillStyle = 'rgba(16, 185, 129, 0.075)';
    for (let baseX = -farScroll; baseX < width + farPeriod; baseX += farPeriod) {
      const cx = baseX + 90;
      const topY = groundY - 145;
      ctx.beginPath();
      ctx.moveTo(cx, topY);
      ctx.lineTo(cx - 48, groundY);
      ctx.lineTo(cx + 48, groundY);
      ctx.closePath();
      ctx.fill();

      const cx2 = baseX + 210;
      const topY2 = groundY - 115;
      ctx.beginPath();
      ctx.moveTo(cx2, topY2);
      ctx.lineTo(cx2 - 38, groundY);
      ctx.lineTo(cx2 + 38, groundY);
      ctx.closePath();
      ctx.fill();
    }

    const midPeriod = 220;
    const midScroll = (timeSec * 38) % midPeriod;
    for (let baseX = -midScroll; baseX < width + midPeriod; baseX += midPeriod) {
      const tx = baseX + 110;
      ctx.fillStyle = 'rgba(16, 185, 129, 0.13)';
      ctx.fillRect(tx - 5, groundY - 26, 10, 26);

      for (let tier = 0; tier < 3; tier++) {
        const peakY = groundY - 132 + tier * 26;
        const baseY = peakY + 46;
        const halfW = 24 + tier * 11;
        ctx.beginPath();
        ctx.moveTo(tx, peakY);
        ctx.lineTo(tx - halfW, baseY);
        ctx.lineTo(tx + halfW, baseY);
        ctx.closePath();
        ctx.fill();
      }

      const fy = groundY - 68 + Math.sin(timeSec * 2.1 + baseX * 0.02) * 14;
      ctx.fillStyle = 'rgba(110, 231, 183, 0.24)';
      ctx.beginPath();
      ctx.arc(baseX + 42, fy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (level.themeBg === 'city-bg') {
    const period = 340;
    const farScroll = (timeSec * 18) % period;
    ctx.fillStyle = 'rgba(245, 158, 11, 0.075)';
    for (let baseX = -farScroll; baseX < width + period; baseX += period) {
      ctx.fillRect(baseX + 20, groundY - 140, 56, 140);
      ctx.fillRect(baseX + 95, groundY - 185, 68, 185);
      ctx.fillRect(baseX + 185, groundY - 120, 52, 120);
      ctx.fillRect(baseX + 255, groundY - 160, 62, 160);
    }

    const midPeriod = 280;
    const midScroll = (timeSec * 36) % midPeriod;
    for (let baseX = -midScroll; baseX < width + midPeriod; baseX += midPeriod) {
      // Skyline buildings + lit amber window dots
      ctx.fillStyle = 'rgba(245, 158, 11, 0.11)';
      ctx.fillRect(baseX + 40, groundY - 110, 64, 110);
      ctx.fillRect(baseX + 145, groundY - 82, 54, 82);
      ctx.fillStyle = 'rgba(253, 224, 71, 0.15)';
      for (let row = 0; row < 4; row++) {
        ctx.fillRect(baseX + 52, groundY - 96 + row * 20, 12, 9);
        ctx.fillRect(baseX + 76, groundY - 96 + row * 20, 12, 9);
      }
      // Streetlamp
      ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
      ctx.fillRect(baseX + 235, groundY - 78, 3, 78);
      ctx.fillRect(baseX + 235, groundY - 78, 14, 3);
    }
    return;
  }

  if (level.themeBg === 'sky-bg') {
    const period = 360;
    const scroll = (timeSec * 28) % period;
    for (let baseX = -scroll; baseX < width + period; baseX += period) {
      ctx.fillStyle = 'rgba(186, 230, 253, 0.09)';
      const cy = Math.round(groundY * 0.28);
      ctx.beginPath();
      ctx.arc(baseX + 80, cy, 24, 0, Math.PI * 2);
      ctx.arc(baseX + 106, cy - 10, 30, 0, Math.PI * 2);
      ctx.arc(baseX + 136, cy, 22, 0, Math.PI * 2);
      ctx.fill();

      const cy2 = Math.round(groundY * 0.54);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.075)';
      ctx.beginPath();
      ctx.arc(baseX + 230, cy2, 20, 0, Math.PI * 2);
      ctx.arc(baseX + 255, cy2 - 8, 25, 0, Math.PI * 2);
      ctx.arc(baseX + 280, cy2, 18, 0, Math.PI * 2);
      ctx.fill();
    }
    return;
  }

  if (level.themeBg === 'abstract-bg') {
    const period = 300;
    const scroll = (timeSec * 32) % period;
    for (let baseX = -scroll; baseX < width + period; baseX += period) {
      ctx.strokeStyle = 'rgba(236, 72, 153, 0.14)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(baseX + 85, groundY * 0.34, 28, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = 'rgba(244, 114, 182, 0.08)';
      ctx.save();
      ctx.translate(baseX + 210, groundY * 0.62);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-20, -20, 40, 40);
      ctx.restore();
    }
    return;
  }

  if (level.themeBg === 'home-bg') {
    const period = 320;
    const scroll = (timeSec * 30) % period;
    for (let baseX = -scroll; baseX < width + period; baseX += period) {
      // Framed wall portraits
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.14)';
      ctx.lineWidth = 2;
      ctx.strokeRect(baseX + 60, Math.round(groundY * 0.25), 42, 52);
      ctx.strokeRect(baseX + 116, Math.round(groundY * 0.3), 34, 42);
      // Warm floor lamp & armchair silhouette
      ctx.fillStyle = 'rgba(251, 146, 60, 0.1)';
      ctx.fillRect(baseX + 215, groundY - 98, 4, 98);
      ctx.beginPath();
      ctx.moveTo(baseX + 199, groundY - 98);
      ctx.lineTo(baseX + 235, groundY - 98);
      ctx.lineTo(baseX + 227, groundY - 118);
      ctx.lineTo(baseX + 207, groundY - 118);
      ctx.closePath();
      ctx.fill();
    }
    return;
  }

  // wardrobe-bg: boutique clothing rack bar, coat hangers, and mirror arch silhouettes
  const period = 320;
  const scroll = (timeSec * 30) % period;
  for (let baseX = -scroll; baseX < width + period; baseX += period) {
    const barY = Math.round(groundY * 0.38);
    ctx.strokeStyle = 'rgba(139, 92, 246, 0.14)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(baseX + 40, barY);
    ctx.lineTo(baseX + 170, barY);
    ctx.stroke();

    // Hanger silhouettes
    for (let h = 0; h < 3; h++) {
      const hx = baseX + 65 + h * 40;
      ctx.beginPath();
      ctx.moveTo(hx, barY);
      ctx.lineTo(hx - 15, barY + 14);
      ctx.lineTo(hx + 15, barY + 14);
      ctx.closePath();
      ctx.stroke();
    }

    // Tall boutique arch mirror silhouette
    ctx.fillStyle = 'rgba(139, 92, 246, 0.08)';
    ctx.beginPath();
    ctx.roundRect(baseX + 220, groundY - 148, 56, 148, [28, 28, 0, 0]);
    ctx.fill();
  }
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

  // Clear canvas transparently so dynamic CSS theme backdrop (.kitchen-bg / .park-bg / .forest-bg) shows through
  ctx.clearRect(0, 0, width, height);

  // Subtle themed parallax environment (kitchen / park / forest)
  renderThemeBackdrop(ctx, width, groundY, level, timeSec);

  // Scrolling background grid harmonized to theme color
  const gridStep = 48;
  const gridRgbMap: Record<LinguaLevel['themeBg'], string> = {
    'kitchen-bg': '56, 189, 248',
    'park-bg': '168, 85, 247',
    'forest-bg': '16, 185, 129',
    'city-bg': '245, 158, 11',
    'sky-bg': '14, 165, 233',
    'abstract-bg': '236, 72, 153',
    'home-bg': '251, 146, 60',
    'wardrobe-bg': '139, 92, 246',
  };
  const gridRgb = gridRgbMap[level.themeBg];
  ctx.strokeStyle = `rgba(${gridRgb}, ${(0.055 + beatPulse * 0.045).toFixed(3)})`;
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
  ctx.fillStyle = 'rgba(11, 17, 32, 0.92)';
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
