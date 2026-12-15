"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; z: number; nx: number; ny: number; nz: number };

// A small, local canvas sculpture. No 3D engine, textures, downloads or WebGL context.
export function OrbitalSculpture({ className }: { className: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0 };
    const vertices: Point[] = [];
    const rings = 88;
    const sides = 28;
    let frame = 0;
    let size = 420;

    for (let i = 0; i <= rings; i++) {
      const u = i / rings * Math.PI * 2;
      for (let j = 0; j <= sides; j++) {
        const v = j / sides * Math.PI * 2;
        const radius = 1.15 + 0.41 * Math.cos(v);
        vertices.push({
          x: radius * Math.cos(u), y: radius * Math.sin(u), z: 0.41 * Math.sin(v),
          nx: Math.cos(v) * Math.cos(u), ny: Math.cos(v) * Math.sin(u), nz: Math.sin(v),
        });
      }
    }

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, size, size);
      const ax = 0.77 + pointer.y * 0.22;
      const ay = -0.32 + pointer.x * 0.28;
      const az = -0.46;
      const rotate = (x: number, y: number, z: number) => {
        const y1 = y * Math.cos(ax) - z * Math.sin(ax);
        const z1 = y * Math.sin(ax) + z * Math.cos(ax);
        const x2 = x * Math.cos(ay) + z1 * Math.sin(ay);
        const z2 = -x * Math.sin(ay) + z1 * Math.cos(ay);
        return { x: x2 * Math.cos(az) - y1 * Math.sin(az), y: x2 * Math.sin(az) + y1 * Math.cos(az), z: z2 };
      };
      const points = vertices.map((point) => {
        const p = rotate(point.x, point.y, point.z);
        const n = rotate(point.nx, point.ny, point.nz);
        const perspective = 5 / (5 - p.z);
        return { x: size / 2 + p.x * size * 0.24 * perspective, y: size / 2 + p.y * size * 0.24 * perspective, z: p.z, light: Math.max(0, n.x * -0.42 + n.y * -0.58 + n.z * 0.69) };
      });
      const faces = [];
      for (let i = 0; i < rings; i++) {
        for (let j = 0; j < sides; j++) {
          const a = i * (sides + 1) + j;
          const indices = [a, a + sides + 1, a + sides + 2, a + 1];
          faces.push({ indices, depth: indices.reduce((sum, k) => sum + points[k].z, 0) });
        }
      }
      faces.sort((a, b) => a.depth - b.depth);
      for (const face of faces) {
        const light = face.indices.reduce((sum, k) => sum + points[k].light, 0) / 4;
        const specular = Math.pow(light, 9) * 32;
        const red = Math.round(136 + 112 * light + specular);
        const green = Math.round(43 + 91 * light + specular);
        const blue = Math.round(20 + 52 * light + specular);
        context.fillStyle = "rgb(" + Math.min(255, red) + "," + green + "," + blue + ")";
        context.strokeStyle = context.fillStyle;
        context.lineWidth = 0.6;
        context.beginPath();
        face.indices.forEach((k, index) => { if (index === 0) context.moveTo(points[k].x, points[k].y); else context.lineTo(points[k].x, points[k].y); });
        context.closePath();
        context.fill();
        context.stroke();
      }
      canvas.dataset.ready = "true";
    };

    const resize = () => {
      size = canvas.clientWidth || 420;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      draw();
    };
    const scheduleDraw = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        draw();
      });
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reduced.matches) return;
      const bounds = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - bounds.left) / bounds.width - 0.5;
      pointer.y = (event.clientY - bounds.top) / bounds.height - 0.5;
      scheduleDraw();
    };
    const resetTilt = () => {
      pointer.x = 0;
      pointer.y = 0;
      scheduleDraw();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    canvas.addEventListener("pointermove", move, { passive: true });
    canvas.addEventListener("pointerleave", resetTilt);
    reduced.addEventListener("change", resetTilt);
    resize();
    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", resetTilt);
      reduced.removeEventListener("change", resetTilt);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
