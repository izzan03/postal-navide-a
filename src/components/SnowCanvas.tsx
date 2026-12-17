import { useEffect, useRef } from 'react';

export type SnowMode = 'suave' | 'intensa' | 'pausa';

interface SnowCanvasProps {
  mode: SnowMode;
}

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  wobblePhase: number;
  wobbleSpeed: number;
  layer: 0 | 1 | 2;
  isGoldenSpark: boolean;
}

export function SnowCanvas({ mode }: SnowCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerXRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (mode === 'pausa' || prefersReducedMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const flakeCount = mode === 'intensa' ? 210 : 105;
    const speedMultiplier = mode === 'intensa' ? 1.55 : 1;

    const createFlake = (randomY: boolean): Snowflake => {
      const layer = (Math.random() < 0.5 ? 0 : Math.random() < 0.7 ? 1 : 2) as 0 | 1 | 2;
      const baseRadius = layer === 0 ? 1.1 + Math.random() * 1.1 : layer === 1 ? 2 + Math.random() * 1.6 : 3.2 + Math.random() * 2.2;
      const baseSpeed = layer === 0 ? 0.38 + Math.random() * 0.42 : layer === 1 ? 0.75 + Math.random() * 0.7 : 1.25 + Math.random() * 0.9;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12 - Math.random() * 30,
        radius: baseRadius,
        speedY: baseSpeed * speedMultiplier,
        speedX: (Math.random() - 0.5) * 0.35,
        opacity: layer === 0 ? 0.32 + Math.random() * 0.25 : layer === 1 ? 0.55 + Math.random() * 0.28 : 0.72 + Math.random() * 0.25,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.008 + Math.random() * 0.015,
        layer,
        isGoldenSpark: Math.random() < 0.08,
      };
    };

    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => createFlake(true));

    const handlePointerMove = (e: PointerEvent) => {
      const normalized = (e.clientX / Math.max(width, 1)) * 2 - 1;
      pointerXRef.current = normalized;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    let smoothWind = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const targetWind = pointerXRef.current * (mode === 'intensa' ? 0.9 : 0.45);
      smoothWind += (targetWind - smoothWind) * 0.03;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.wobblePhase += f.wobbleSpeed;
        const sway = Math.sin(f.wobblePhase) * (f.layer === 0 ? 0.25 : f.layer === 1 ? 0.48 : 0.7);
        const depthWind = smoothWind * (0.45 + f.layer * 0.45);

        f.x += f.speedX + sway + depthWind;
        f.y += f.speedY;

        if (f.y > height + 14) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x > width + 14) f.x = -10;
        if (f.x < -14) f.x = width + 10;

        ctx.beginPath();
        if (f.layer === 2) {
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.4);
          if (f.isGoldenSpark) {
            grad.addColorStop(0, `rgba(247, 214, 134, ${f.opacity})`);
            grad.addColorStop(1, 'rgba(247, 214, 134, 0)');
          } else {
            grad.addColorStop(0, `rgba(255, 252, 245, ${f.opacity})`);
            grad.addColorStop(1, 'rgba(255, 252, 245, 0)');
          }
          ctx.fillStyle = grad;
          ctx.arc(f.x, f.y, f.radius * 1.4, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = f.isGoldenSpark
            ? `rgba(245, 210, 128, ${f.opacity * 0.85})`
            : `rgba(248, 250, 252, ${f.opacity})`;
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20"
    />
  );
}
