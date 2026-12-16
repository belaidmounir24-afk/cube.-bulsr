export interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  rotation: number;
  vRot: number;
  gravityScale: number;
}

export interface PulseRing {
  active: boolean;
  x: number;
  y: number;
  startRadius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: string;
  lineWidth: number;
}

const POOL_SIZE = 220;
const RING_POOL_SIZE = 24;

export class ParticlePool {
  readonly items: Particle[];
  readonly rings: PulseRing[];
  private cursor = 0;
  private ringCursor = 0;

  constructor() {
    this.items = Array.from({ length: POOL_SIZE }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      size: 4,
      life: 0,
      maxLife: 1,
      color: '#38BDF8',
      rotation: 0,
      vRot: 0,
      gravityScale: 0,
    }));

    this.rings = Array.from({ length: RING_POOL_SIZE }, () => ({
      active: false,
      x: 0,
      y: 0,
      startRadius: 8,
      maxRadius: 64,
      life: 0,
      maxLife: 0.35,
      color: '#38BDF8',
      lineWidth: 2.5,
    }));
  }

  clear(): void {
    for (let i = 0; i < POOL_SIZE; i++) {
      this.items[i].active = false;
    }
    for (let i = 0; i < RING_POOL_SIZE; i++) {
      this.rings[i].active = false;
    }
  }

  hasActive(): boolean {
    for (let i = 0; i < POOL_SIZE; i++) {
      if (this.items[i].active) return true;
    }
    for (let i = 0; i < RING_POOL_SIZE; i++) {
      if (this.rings[i].active) return true;
    }
    return false;
  }

  private alloc(): Particle {
    const p = this.items[this.cursor];
    this.cursor = (this.cursor + 1) % POOL_SIZE;
    return p;
  }

  emitRing(
    x: number,
    y: number,
    startRadius: number,
    maxRadius: number,
    color: string,
    duration = 0.32,
    lineWidth = 2.5,
  ): void {
    const r = this.rings[this.ringCursor];
    this.ringCursor = (this.ringCursor + 1) % RING_POOL_SIZE;
    r.active = true;
    r.x = x;
    r.y = y;
    r.startRadius = startRadius;
    r.maxRadius = maxRadius;
    r.maxLife = duration;
    r.life = duration;
    r.color = color;
    r.lineWidth = lineWidth;
  }

  emitBurst(
    x: number,
    y: number,
    count: number,
    color: string,
    speedMin: number,
    speedMax: number,
    sizeMin: number,
    sizeMax: number,
    lifeMax: number,
    gravityScale = 0.4,
    angleSpreadMin = -Math.PI,
    angleSpreadMax = Math.PI,
  ): void {
    for (let i = 0; i < count; i++) {
      const p = this.alloc();
      const angle = angleSpreadMin + Math.random() * (angleSpreadMax - angleSpreadMin);
      const spd = speedMin + Math.random() * (speedMax - speedMin);
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = Math.cos(angle) * spd;
      p.vy = Math.sin(angle) * spd;
      p.size = sizeMin + Math.random() * (sizeMax - sizeMin);
      p.maxLife = lifeMax * (0.65 + Math.random() * 0.35);
      p.life = p.maxLife;
      p.color = color;
      p.rotation = Math.random() * Math.PI * 2;
      p.vRot = (Math.random() - 0.5) * 10;
      p.gravityScale = gravityScale;
    }
  }

  emitTrail(x: number, y: number, color: string): void {
    const p = this.alloc();
    p.active = true;
    p.x = x;
    p.y = y + (Math.random() - 0.5) * 8;
    p.vx = -60 - Math.random() * 60;
    p.vy = (Math.random() - 0.5) * 30;
    p.size = 3 + Math.random() * 3;
    p.maxLife = 0.24;
    p.life = 0.24;
    p.color = color;
    p.rotation = 0;
    p.vRot = 0;
    p.gravityScale = 0;
  }

  update(dt: number): void {
    for (let i = 0; i < POOL_SIZE; i++) {
      const p = this.items[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.vy += 1200 * p.gravityScale * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.vRot * dt;
    }

    for (let i = 0; i < RING_POOL_SIZE; i++) {
      const r = this.rings[i];
      if (!r.active) continue;
      r.life -= dt;
      if (r.life <= 0) {
        r.active = false;
      }
    }
  }
}
