export type Point = { x: number; y: number };
export type Bounds = { left: number; right: number; top: number; bottom: number };

const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

// Pointer samples and simulation frames arrive at different rates. Keep all
// velocities in viewport pixels per second, with a short memory of the gesture.
export class OrbiDrift {
  readonly point: Point;
  private hand: Point;
  private vx = 0;
  private vy = 0;
  private spin = 0;
  private elapsed = 0;
  angle = 0;
  held = true;
  destination: Point | null = null;

  constructor(private origin: Point, private sampleTime: number, private mobile: boolean) {
    this.point = { ...origin };
    this.hand = { ...origin };
  }

  pull(dx: number, dy: number, time: number, bounds: Bounds, reduced: boolean) {
    const x = this.origin.x + dx;
    const y = this.origin.y + dy;
    if (x === this.hand.x && y === this.hand.y) return;
    const dt = clamp((time - this.sampleTime) / 1000, .006, .1);
    const weight = 1 - Math.exp(-dt / .038);
    this.vx += ((x - this.hand.x) / dt - this.vx) * weight;
    this.vy += ((y - this.hand.y) / dt - this.vy) * weight;
    this.hand = { x, y };
    this.sampleTime = time;
    // Stay within a fingertip of the grab point even on a fast swipe.
    const slack = reduced ? 0 : this.mobile ? 6 : 12;
    this.point.x = clamp(this.point.x, x - slack, x + slack);
    this.point.y = clamp(this.point.y, y - slack, y + slack);
    this.constrain(bounds);
  }

  release(time: number, allowThrow: boolean, width: number) {
    this.held = false;
    // A deliberate pause means "put it here", even after a very fast drag.
    const freshness = clamp((110 - (time - this.sampleTime)) / 80, 0, 1);
    const limit = clamp(width * 1.35, 800, 1720);
    const gain = allowThrow ? freshness * Math.min(.9, limit / Math.max(1, this.speed)) : 0;
    this.vx *= gain;
    this.vy *= gain;
  }

  get speed() { return Math.hypot(this.vx, this.vy); }
  get slowing() { return !this.held && !this.destination && this.elapsed > .48 && this.speed < 26; }

  private constrain({ left, right, top, bottom }: Bounds) {
    const p = this.point;
    const x = clamp(p.x, left, right);
    const y = clamp(p.y, top, bottom);
    // Only reflect the component directed into the wall. A glancing hit
    // carries on along the edge and each bounce loses energy.
    if (!this.held) {
      if ((p.x - x) * this.vx > 0) this.vx *= -.58;
      if ((p.y - y) * this.vy > 0) this.vy *= -.58;
    }
    p.x = x;
    p.y = y;
  }

  step(dt: number, bounds: Bounds) {
    const p = this.point;
    let lean: number;
    if (this.held) {
      const follow = 1 - Math.exp(-(this.mobile ? 56 : 38) * dt);
      lean = clamp((this.hand.x - p.x) * 2, -26, 26);
      p.x += (this.hand.x - p.x) * follow;
      p.y += (this.hand.y - p.y) * follow;
    } else {
      this.elapsed += dt;
      // Only a gentle nudge away from text, even when the next gap is far away.
      if (this.destination) {
        const dx = this.destination.x - p.x;
        const dy = this.destination.y - p.y;
        const steer = Math.min(15, 620 / Math.max(1, Math.hypot(dx, dy)));
        this.vx += dx * steer * dt;
        this.vy += dy * steer * dt;
      }
      const drag = this.destination ? 7.6 : 1.55;
      const decay = Math.exp(-drag * dt);
      p.x += this.vx * (1 - decay) / drag;
      p.y += this.vy * (1 - decay) / drag;
      this.vx *= decay;
      this.vy *= decay;
      lean = clamp(this.vx * .023, -28, 28);
    }
    this.constrain(bounds);
    this.spin += ((lean - this.angle) * 90 - this.spin * 12) * dt;
    this.angle += this.spin * dt;
  }

  get settled() {
    const p = this.point;
    return this.destination && this.speed < 2 && Math.abs(this.angle) < .3
      && Math.hypot(this.destination.x - p.x, this.destination.y - p.y) < 1;
  }
}
