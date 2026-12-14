import { useEffect, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import sculptureRender from '../../assets/images/rishit_glass_r_sculpture_1797236218209.jpg';

interface HeroSculptureStageProps {
  className?: string;
}

interface DustParticle {
  x: number;
  y: number;
  radius: number;
  vy: number;
  vx: number;
  alpha: number;
  color: string;
}

const PARTICLE_COLORS = [
  'rgba(200, 255, 22,',
  'rgba(57, 217, 255,',
  'rgba(22, 214, 160,',
  'rgba(235, 248, 255,',
];

/**
 * Photorealistic 3D optical-glass & dark-chrome R sculpture centerpiece
 * with spring-damped 3D perspective parallax, cursor-reactive studio specular
 * reflection sweep, feathered zero-seam canvas integration, and subtle
 * floating studio light particles.
 */
export function HeroSculptureStage({ className = '' }: HeroSculptureStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  // Normalized pointer coordinates (-1..1) with smooth studio spring physics
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 20, mass: 0.9 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 20, mass: 0.9 });

  const rotateY = useTransform(smoothX, [-1, 1], [-8.5, 8.5]);
  const rotateX = useTransform(smoothY, [-1, 1], [6.5, -6.5]);
  const translateX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const translateY = useTransform(smoothY, [-1, 1], [-8, 8]);

  // Dynamic cursor-reactive studio specular glow coordinates (percentage)
  const glareX = useTransform(smoothX, [-1, 1], [28, 72]);
  const glareY = useTransform(smoothY, [-1, 1], [24, 70]);
  const specularOverlay = useMotionTemplate`radial-gradient(290px circle at ${glareX}% ${glareY}%, rgba(200, 255, 22, 0.16), rgba(57, 217, 255, 0.12) 44%, transparent 74%)`;

  // Global gentle pointer tracking so tilting feels responsive across the hero
  useEffect(() => {
    if (reducedMotion) return;

    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (coarsePointer) return;

    const handlePointerMove = (event: PointerEvent) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (event.clientX - cx) / (rect.width * 0.95)));
      const ny = Math.max(-1, Math.min(1, (event.clientY - cy) / (rect.height * 0.95)));

      pointerX.set(nx);
      pointerY.set(ny);
    };

    const handleWindowLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handleWindowLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handleWindowLeave);
    };
  }, [pointerX, pointerY, reducedMotion]);

  // Subtle floating studio atmosphere dust particles (pauses cleanly offscreen)
  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = stage.clientWidth || 520;
    let height = stage.clientHeight || 520;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = stage.clientWidth || 520;
      height = stage.clientHeight || 520;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);

    const particles: DustParticle[] = Array.from({ length: 28 }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.9 + Math.random() * 1.7,
      vy: -(0.12 + Math.random() * 0.24),
      vx: (Math.random() - 0.5) * 0.14,
      alpha: 0.18 + Math.random() * 0.36,
      color: PARTICLE_COLORS[index % PARTICLE_COLORS.length],
    }));

    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    visibilityObserver.observe(stage);

    let rafId = 0;
    const tick = () => {
      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;

          // Fade particles near stage edges so they blend softly
          const dx = (p.x - width / 2) / (width * 0.48);
          const dy = (p.y - height / 2) / (height * 0.48);
          const dist = Math.sqrt(dx * dx + dy * dy);
          const edgeFade = Math.max(0, 1 - Math.max(0, dist - 0.5) * 2);

          if (edgeFade > 0.01) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `${p.color}${(p.alpha * edgeFade).toFixed(3)})`;
            ctx.fill();
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [reducedMotion]);

  return (
    <div
      ref={stageRef}
      className={`relative flex h-full w-full items-center justify-center select-none ${className}`}
      style={{ perspective: '1200px' }}
    >
      {/* Ambient Volumetric Studio Backglow Behind Sculpture (extends seamlessly into hero lighting) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 opacity-90"
        style={{
          background:
            'radial-gradient(52% 38% at 54% 34%, rgba(168, 255, 36, 0.28) 0%, rgba(22, 214, 160, 0.14) 44%, transparent 74%), radial-gradient(46% 46% at 68% 58%, rgba(57, 217, 255, 0.24) 0%, rgba(40, 123, 255, 0.12) 48%, transparent 76%)',
          transform: 'rotate(-22deg)',
          filter: 'blur(36px)',
        }}
      />

      {/* Interactive 3D Perspective-Tilting Optical Glass & Dark Chrome R Sculpture */}
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 16 }}
        animate={reducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={
          reducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                x: translateX,
                y: translateY,
                transformStyle: 'preserve-3d',
              }
        }
        className="relative z-10 flex h-full w-full items-center justify-center"
      >
        <div
          className={`relative aspect-square h-full max-h-[540px] w-auto max-w-full ${
            reducedMotion ? '' : 'animate-sculpture-breathe'
          }`}
          style={{
            maskImage:
              'radial-gradient(ellipse 73% 71% at 50% 50%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.92) 68%, rgba(0,0,0,0.42) 84%, transparent 99%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 73% 71% at 50% 50%, rgba(0,0,0,1) 56%, rgba(0,0,0,0.92) 68%, rgba(0,0,0,0.42) 84%, transparent 99%)',
          }}
        >
          <img
            src={sculptureRender}
            alt="Photorealistic 3D transparent optical glass and dark chrome R sculpture resting on a circular brushed-chrome pedestal illuminated by emerald-lime and electric cyan studio lighting"
            loading="eager"
            decoding="async"
            fetchPriority="high"
            draggable={false}
            className="h-full w-full object-contain drop-shadow-[0_32px_64px_rgba(0,0,0,0.92)]"
          />

          {/* Cursor-Reactive Specular Glass Reflection Sweep */}
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 mix-blend-screen opacity-80"
              style={{ backgroundImage: specularOverlay }}
            />
          )}
        </div>
      </motion.div>

      {/* Subtle Floating Studio Atmosphere Dust Motes */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />
      )}
    </div>
  );
}
