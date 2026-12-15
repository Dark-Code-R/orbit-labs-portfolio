// Positions are viewport coordinates at the centre of the helmet and suit together.
import { OrbiDrift, type Bounds, type Point } from "./orbi-drift";
type Spot = Point & { size: number };
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));
const ratio = 124 / 128;

// Read the visible obstacles once per landing, then try candidate spots in memory.
function landingAreas(pet: HTMLElement, height: number) {
  const areas: DOMRect[] = [];
  const range = document.createRange();
  const obstacles = document.querySelectorAll<HTMLElement>(
    "main :is(h1,h2,h3,p,a,button,summary,form,.contact-form,[role=status],.kicker,.marquee), footer, .whatsapp-float",
  );
  for (const el of obstacles) {
    if (el === pet) continue;
    const box = el.getBoundingClientRect();
    if (!box.width || box.top > height || box.bottom < 0) continue;
    // A heading can span the whole row even when the last words end halfway across.
    if (el.matches("h1,h2,h3,p")) {
      range.selectNodeContents(el);
      areas.push(...range.getClientRects());
    } else areas.push(box);
  }
  return areas;
}

function clearAltitude(areas: DOMRect[], x: number, preferred: number, size: number, top: number, bottom: number) {
  if (bottom < top) return null;
  const radius = size * .67;
  const padding = size * .76;
  const blocked: [number, number][] = [];
  for (const box of areas) {
    if (box.left < x + radius && box.right > x - radius) blocked.push([box.top - padding, box.bottom + padding]);
  }
  let closest: number | null = null;
  let start = top;
  blocked.sort((a, b) => a[0] - b[0]);
  blocked.push([bottom, bottom]);
  for (const [end, after] of blocked) {
    if (end >= start) {
      const candidate = clamp(preferred, start, Math.min(end, bottom));
      if (closest === null || Math.abs(candidate - preferred) < Math.abs(closest - preferred)) closest = candidate;
    }
    start = Math.max(start, after);
    if (start > bottom) break;
  }
  return closest === null ? null : { x, y: closest, size };
}

export function createFlight(
  button: HTMLButtonElement,
  rail: HTMLElement,
  motion: MediaQueryList,
  getPosition: () => number,
  launch: () => void,
) {
  const band = document.querySelector<HTMLElement>(".marquee")!;
  const layout = rail.closest<HTMLElement>(".hero-layout")!;
  const header = document.querySelector<HTMLElement>(".site-header")!;
  const art = button.querySelector("svg")!;
  const jet = art.querySelector<SVGGElement>("[data-thruster]")!;
  const touch = window.matchMedia("(pointer: coarse)");
  let frame = 0;
  let lastTime = 0;
  let lastScroll = window.scrollY;
  let point: Point | null = null;
  let vx = 0, vy = 0, impulse = 0;
  let size = 0;
  let held = false;
  let grabbedAt: (Spot & { time: number }) | null = null;
  let drift: OrbiDrift | null = null;
  let side: "left" | "right" = window.innerWidth <= 1150 ? "right" : "left";
  let spot: Spot | null | undefined;
  let scanPending = false;
  let lastPush = -Infinity;
  let lastRoll = -Infinity;
  let roll: Animation | undefined;
  let tilt = 0;
  let dirty = false;
  let viewport = measure();

  function measure() {
    const home = rail.getBoundingClientRect();
    const hero = layout.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const headerHeight = header.offsetHeight;
    const homeSize = home.height / ratio;
    const scroll = window.scrollY;
    return {
      home, width, height, headerHeight, gutter: hero.left, homeSize,
      homeTop: home.top + scroll, stripTop: hero.bottom + scroll, stripHeight: band.offsetHeight,
      mobile: width <= 760 || touch.matches,
      toggle: band.querySelector("button")?.offsetWidth ?? 0,
    };
  }

  function placeHome() {
    button.style.translate = viewport.home.width * getPosition() + "px 0";
  }

  function paint(bank: number) {
    if (!point) return;
    const { width, height, headerHeight, homeSize } = viewport;
    const half = size * .5;
    // Only constrain the drawing, so a spring can still settle when a resize
    // puts the home ledge outside the visible window.
    const left = clamp(point.x - half, 2, width - size - 2);
    const top = clamp(point.y - half * ratio, headerHeight, height - size);
    button.style.translate = left + "px " + top + "px";
    button.style.scale = String(size / homeSize);
    tilt = bank;
    art.style.transform = `rotate(${bank.toFixed(1)}deg) scaleX(var(--facing, 1))`;
  }

  function landAtHome() {
    point = null;
    drift = null;
    vx = vy = impulse = 0;
    roll?.cancel();
    delete band.dataset.orbi;
    delete button.dataset.docked;
    delete button.dataset.flight;
    placeHome();
    button.style.removeProperty("scale");
    tilt = 0;
    art.style.removeProperty("transform");
    jet.style.removeProperty("--thrust");
  }

  function bounds(): Bounds {
    const pad = size * .5 + 5;
    return { left: pad, right: viewport.width - pad, top: viewport.headerHeight + pad, bottom: viewport.height - pad };
  }

  function nearby(p: Point, box: Bounds): Point {
    // Prefer the release point. Check beside it before moving past long text.
    const top = box.top + size * .24;
    const bottom = box.bottom - size * .24;
    let closest: Spot | null = null;
    let distance = Infinity;
    const areas = landingAreas(button, viewport.height);
    for (const offset of [0, -1, 1, -2, 2]) {
      const x = clamp(p.x + offset * size, box.left, box.right);
      const candidate = clearAltitude(areas, x, p.y, size, top, bottom);
      if (!candidate) continue;
      const d = Math.hypot(candidate.x - p.x, candidate.y - p.y);
      if (d < distance) {
        distance = d;
        closest = candidate;
      }
      if (distance < size) break;
    }
    return closest ?? { x: clamp(p.x, box.left, box.right), y: clamp(p.y, box.top, box.bottom) };
  }

  function floatFree(body: OrbiDrift, dt: number) {
    const box = bounds();
    if (body.slowing) body.destination = nearby(body.point, box);
    const steps = Math.ceil(dt * 60);
    for (let i = 0; i < steps; i++) body.step(dt / steps, box);
    if (body.settled && body.destination) {
      Object.assign(body.point, body.destination);
      button.dataset.flight = "rest";
      paint(0);
      return;
    }
    paint(body.angle);
    frame = requestAnimationFrame(update);
  }

  function update(now: number) {
    frame = 0;
    if ((held && !drift?.held) || document.hidden) return;
    if (dirty) {
      viewport = measure();
      if (drift) drift.destination = null;
      if (!point) placeHome();
      dirty = false;
    }
    const { width, height, headerHeight, home, homeTop, stripHeight, homeSize, gutter, mobile } = viewport;
    const scroll = window.scrollY;
    const delta = scroll - lastScroll;
    lastScroll = scroll;
    if (motion.matches && !held && (!drift || delta)) {
      if (point) landAtHome();
      return;
    }
    const fly = height > headerHeight + 140 && scroll > Math.min(90, homeTop * .24);
    const stripTop = Math.max(headerHeight, viewport.stripTop - scroll);
    if (!fly) scanPending = false;
    if (!fly && !point) return;

    const homeX = home.left + home.width * getPosition() + homeSize / 2;
    const homeY = homeTop - scroll + home.height / 2;
    // Keep up on slower screens, splitting delayed frames into stable physics steps.
    const elapsed = clamp((now - lastTime) / 1000, .001, .08);
    const dt = elapsed * (mobile ? 1.22 : 1);
    lastTime = now;
    if (drift) {
      if (motion.matches) {
        paint(0);
        if (!held) button.dataset.flight = "rest";
        return;
      }
      if (held || !delta || !fly) return floatFree(drift, held ? elapsed : dt);
      // Resume the scroll path from the actual landing side.
      side = drift.point.x < width / 2 ? "left" : "right";
      drift = null;
      spot = undefined;
    }
    const right = side === "right";
    const inward = right ? -1 : 1;
    const cruiseSize = clamp(width * .055, 57, 79);
    const inset = clamp(gutter / 2, cruiseSize / 2 + 10, 104);
    const edgeX = right ? width - inset : inset;
    const top = headerHeight + stripHeight + cruiseSize * .8;
    const bottom = height - cruiseSize * .8 - (right && width > 1150 ? 92 : 6);
    const altitude = top + (bottom - top) * (.5 + .24 * Math.sin(lastScroll / height * 2.4 - .8));

    // Vertical thrust reverses with the scroll. The inward arc decays faster
    // than the lift, so Orbi sweeps out and glides back on a different path.
    const limit = Math.min(245, height * .32);
    if (delta) lastPush = now;
    impulse = fly ? clamp(impulse + delta * .84, -limit, limit) * Math.exp(-2.9 * dt) : 0;
    const boost = Math.abs(impulse) / limit;
    // A light nudge should keep the current anchor. Read text geometry only
    // after the gesture so small trackpad deltas don't make the target jump.
    if (!fly || boost >= .32) spot = undefined;
    if (scanPending && now - lastPush > 90 && boost < .32) {
      const areas = landingAreas(button, height);
      spot = clearAltitude(areas, edgeX, altitude, cruiseSize, top, bottom)
        ?? clearAltitude(areas, edgeX + inward * cruiseSize, altitude, cruiseSize, top, bottom)
        ?? clearAltitude(areas, right ? width - 33 : 33, altitude, 49, top, bottom);
      scanPending = false;
    }
    const dock = fly && spot === null && stripTop < height - stripHeight;
    const goalSize = !fly ? homeSize : dock ? 44 : spot?.size ?? cruiseSize;
    const arc = Math.min(width * .24, 212) * boost ** 1.5;
    let x = (spot?.x ?? edgeX) + inward * arc;
    let y = clamp((spot?.y ?? altitude) - impulse, top, bottom);
    if (!fly) {
      x = homeX;
      y = homeY;
    } else if (dock) {
      // Only use the ticker when the entire edge is occupied by controls or text.
      x = (right ? width - viewport.toggle - 28 : 28) + inward * arc;
      y = stripTop + stripHeight / 2 + Math.abs(impulse);
    }
    if (dock && band.dataset.orbi !== side) {
      band.dataset.orbi = side;
      button.dataset.docked = "";
    } else if (!dock && band.dataset.orbi) {
      delete band.dataset.orbi;
      delete button.dataset.docked;
    }

    if (!point) {
      launch();
      const visible = homeY + delta > headerHeight && homeY + delta < height;
      point = visible ? { x: homeX, y: homeY + delta } : { x, y };
      size = visible ? homeSize : goalSize;
      button.dataset.flight = "moving";
    }

    // One playful roll on a strong flick, never on every wheel tick.
    if (fly && boost > .89 && delta && now - lastRoll > 6500) {
      lastRoll = now;
      roll = art.animate(
        [{ rotate: "0deg" }, { rotate: (Math.sign(delta) * inward * 360) + "deg" }],
        { duration: mobile ? 820 : 1050, easing: "cubic-bezier(.42,0,.18,1)" },
      );
    }
    const steps = Math.ceil(dt * 60);
    const step = dt / steps;
    for (let i = 0; i < steps; i++) {
      vx = (vx + (x - point.x) * 104 * step) * Math.exp(-12 * step);
      vy = (vy + (y - point.y) * 84 * step) * Math.exp(-10 * step);
      point.x += vx * step;
      point.y += vy * step;
    }
    size += (goalSize - size) * (1 - Math.exp(-12 * dt));
    const settled = !scanPending && Math.abs(impulse) < 1.25 && Math.hypot(x - point.x, y - point.y) < 1
      && Math.hypot(vx, vy) < 5 && Math.abs(goalSize - size) < .25;
    if (settled) {
      if (!fly) return landAtHome();
      point = { x, y };
      size = goalSize;
      vx = vy = impulse = 0;
      button.dataset.flight = "rest";
      paint(0);
      return;
    }
    const speed = Math.hypot(vx, vy);
    const catchable = fly && spot !== undefined && speed < 52 && Math.hypot(x - point.x, y - point.y) < 9;
    const phase = catchable ? "rest" : "moving";
    if (button.dataset.flight !== phase) button.dataset.flight = phase;
    jet.style.setProperty("--thrust", String(Math.min(1, speed / 250)));
    paint(clamp(vx * .026 + inward * (impulse * .11 - vy * .025), -33, 33));
    frame = requestAnimationFrame(update);
  }

  function schedule() {
    scanPending = true;
    if (!frame && !held) {
      lastTime = performance.now() - 16;
      frame = requestAnimationFrame(update);
    }
  }

  function refresh() {
    dirty = true;
    schedule();
  }

  const resize = new ResizeObserver(refresh);
  resize.observe(layout);
  resize.observe(rail);
  resize.observe(band);
  resize.observe(header);
  resize.observe(document.body);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", refresh);
  document.addEventListener("visibilitychange", refresh);
  motion.addEventListener("change", refresh);
  refresh();

  return {
    get away() { return point !== null; },
    placeHome,
    grab(time: number) {
      held = true;
      button.dataset.grabbed = "";
      // The illustration may be mid-bob, offset from its resting coordinates.
      const rect = art.getBoundingClientRect();
      grabbedAt = {
        x: rect.left + rect.width / 2, y: rect.top + rect.height / 2,
        size: button.getBoundingClientRect().width, time,
      };
      roll?.cancel();
      cancelAnimationFrame(frame);
      frame = 0;
      vx = vy = impulse = 0;
    },
    carry(dx: number, dy: number, time: number) {
      if (!grabbedAt) return;
      if (!drift?.held) {
        viewport = measure();
        size = grabbedAt.size;
        drift = new OrbiDrift(grabbedAt, grabbedAt.time, viewport.mobile);
        drift.angle = tilt;
        point = drift.point;
        delete band.dataset.orbi;
        delete button.dataset.docked;
        button.dataset.flight = "free";
        paint(drift.angle);
        lastTime = performance.now();
      }
      drift.pull(dx, dy, time, bounds(), motion.matches);
      if (!frame) frame = requestAnimationFrame(update);
    },
    release(moved: boolean, time: number, pointerUp: boolean) {
      drift?.release(time, moved && pointerUp && !motion.matches, viewport.width);
      grabbedAt = null;
      delete button.dataset.grabbed;
      held = false;
      refresh();
    },
    moveTo(edge: typeof side) {
      drift = null;
      spot = undefined;
      side = edge;
      refresh();
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", refresh);
      document.removeEventListener("visibilitychange", refresh);
      motion.removeEventListener("change", refresh);
      landAtHome();
    },
  };
}
