'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/lib/motion';

interface ParticleSketchProps {
  active: boolean;
  label: string;
  caption: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  radius: number;
}

const PALETTE = ['#ffb020', '#5df2c0', '#ff6a4d', '#f2ede4'];
const BACKGROUND = '14, 13, 12';
const MAX_PARTICLES = 700;

/** Boceto de partículas (no es Pigmento: solo muestra la sensación). Solo anima mientras el panel está abierto. */
export function ParticleSketch({ active, label, caption }: ParticleSketchProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return; // sin canvas 2D: el panel sigue funcionando sin el boceto

    const particles: Particle[] = [];
    let width = 1;
    let height = 1;
    let frame = 0;
    let pointer: { x: number; y: number; time: number } | null = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = `rgb(${BACKGROUND})`;
      ctx.fillRect(0, 0, width, height);
    };

    const spawn = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.6 + 0.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: PALETTE[(Math.random() * PALETTE.length) | 0] ?? '#ffffff',
          radius: Math.random() * 2 + 0.8,
        });
      }
      if (particles.length > MAX_PARTICLES) particles.splice(0, particles.length - MAX_PARTICLES);
    };

    const draw = (time: number) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = `rgba(${BACKGROUND}, 0.14)`;
      ctx.fillRect(0, 0, width, height);
      const idle = !pointer || time - pointer.time > 1500;
      if (idle) spawn(width / 2 + Math.sin(time / 900) * width * 0.32, height / 2 + Math.sin(time / 620 + 1) * height * 0.28, 2);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        if (!p) continue;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.life -= 0.012;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top, time: performance.now() };
      spawn(pointer.x, pointer.y, 4);
    };

    resize();
    if (!reduced) {
      canvas.addEventListener('pointermove', onMove);
      frame = requestAnimationFrame(draw);
    }
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
    };
  }, [active, reduced]);

  return (
    <div className="track-aside">
      <canvas ref={canvasRef} className="sketch" role="img" aria-label={label} />
      <p className="sketch-cap">{caption}</p>
    </div>
  );
}
