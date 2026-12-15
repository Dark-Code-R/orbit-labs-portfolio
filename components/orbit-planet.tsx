import { useEffect, useRef } from "react";
import styles from "./orbit-universe.module.css";

const diameter = 320;
const columns = 512;
const rows = 256;

// Build seamless bands of gas, then project them onto the visible hemisphere.
// The lookup table keeps all the trigonometry out of the animation loop.
function createGlobe(context: CanvasRenderingContext2D) {
  const palette = [
    [53, 13, 151], [87, 36, 212], [107, 53, 240], [149, 89, 255],
    [191, 126, 255], [255, 146, 206], [255, 207, 158],
  ];
  const texture = new Uint32Array(columns * rows);
  for (let x = 0; x < columns; x++) {
    const u = x * 2 * Math.PI / columns;
    for (let y = 0; y < rows; y++) {
      const v = y / rows;
      const f = v + .015 * Math.sin(u * 3 + v * 21) + .009 * Math.sin(u * 6 - v * 51);
      const latitude = f + .005 * Math.sin(u * 10 + f * 84) + .002 * Math.sin(u * 23 - f * 173);
      const bands = 2.65 + 1.56 * Math.sin(latitude * 34) + .96 * Math.sin(latitude * 71)
        + .66 * Math.sin(latitude * 169) + .32 * Math.sin(latitude * 371);
      const tone = Math.max(0, Math.min(bands, palette.length - 1.001));
      const base = Math.floor(tone);
      const a = palette[base], b = palette[base + 1];
      const mix = tone - base;
      const r = a[0] + (b[0] - a[0]) * mix;
      const g = a[1] + (b[1] - a[1]) * mix;
      const blue = a[2] + (b[2] - a[2]) * mix;
      texture[y * columns + x] = 0xff000000 | (blue << 16) | (g << 8) | r;
    }
  }
  const image = context.createImageData(diameter, diameter);
  const pixels = new Uint32Array(image.data.buffer);
  const longitude = new Uint16Array(pixels.length);
  const row = new Uint32Array(pixels.length);
  const tilt = .26;
  const sin = Math.sin(tilt), cos = Math.cos(tilt);
  for (let i = 0; i < pixels.length; i++) {
    const x = ((i % diameter) + .5) * 2 / diameter - 1;
    const y = (Math.floor(i / diameter) + .5) * 2 / diameter - 1;
    const z = Math.sqrt(Math.max(0, 1 - x * x - y * y));
    const lat = Math.asin(y * cos - z * sin);
    const lon = Math.atan2(x, z * cos + y * sin);
    row[i] = Math.round((lat / Math.PI + .5) * (rows - 1)) * columns;
    longitude[i] = Math.round((lon / (2 * Math.PI) + .5) * columns);
  }
  return (offset: number) => {
    for (let i = 0; i < pixels.length; i++) {
      pixels[i] = texture[row[i] + ((longitude[i] + offset) & (columns - 1))];
    }
    context.putImageData(image, 0, 0);
  };
}

export function OrbitPlanet({ running, entering }: { running: boolean; entering: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const draw = useRef<ReturnType<typeof createGlobe> | null>(null);
  const offset = useRef(0);

  useEffect(() => {
    if (!running) return;
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    const paint = draw.current ??= createGlobe(context);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let start = 0, last = 0;
    function tick(now: number) {
      if (!start) start = last = now;
      const elapsed = now - last;
      const time = now - start;
      if (elapsed >= 1000 / 30) {
        const rate = entering ? .48 : .028;
        offset.current = (offset.current + Math.min(elapsed, 80) * rate) % columns;
        paint(Math.floor(offset.current));
        last = now;
      }
      if (!entering || time < 500) frame = requestAnimationFrame(tick);
    }
    function syncMotion() {
      cancelAnimationFrame(frame);
      start = 0;
      paint(Math.floor(offset.current));
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    syncMotion();
    reduced.addEventListener("change", syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", syncMotion);
    };
  }, [running, entering]);

  return (
    <div className={styles.saturn} aria-hidden="true">
      <div className={styles.globe}>
        <canvas width={diameter} height={diameter} ref={canvas} />
      </div>
    </div>
  );
}
