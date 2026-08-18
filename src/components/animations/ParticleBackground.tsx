import React, { useEffect, useRef } from 'react';

export interface ParticleBackgroundProps {
  /**
   * Number of floating particles (defaults to 90, dynamically scaled for smaller viewports)
   */
  particleCount?: number;
  /**
   * Distance threshold in pixels for drawing inter-particle connection lines (default: 150)
   */
  connectionDistance?: number;
  /**
   * Distance threshold in pixels for cursor interaction and orange accent lines (default: 200)
   */
  mouseRadius?: number;
  /**
   * Base particle color template (default: theme-aware subtle white/grey)
   */
  particleColor?: string;
  /**
   * Base inter-particle line color template (default: theme-aware slate grey)
   */
  lineColor?: string;
  /**
   * Mouse accent connection line color template (default: 'rgba(249, 115, 22, ' - Brand Orange)
   */
  accentLineColor?: string;
  /**
   * Optional custom CSS class name for the canvas element
   */
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
}

/**
 * Full-screen interactive particle network canvas background.
 * Renders floating particles drifting smoothly with distance-based constellation lines
 * and an interactive glowing orange cursor connection web with mouse repulsion physics.
 */
export const ParticleBackground: React.FC<ParticleBackgroundProps> = ({
  particleCount,
  connectionDistance = 150,
  mouseRadius = 200,
  particleColor,
  lineColor,
  accentLineColor = 'rgba(249, 115, 22, ',
  className = ''
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;

    // Cursor tracking state
    const mouse = {
      x: null as number | null,
      y: null as number | null,
      isHovered: false
    };

    // Check accessibility: prefers-reduced-motion
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      if (!prefersReducedMotion) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(animationFrameId);
        renderStaticFrame();
      }
    };

    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    // Responsive particle count (80–100 by default on standard screens)
    const getEffectiveCount = (w: number, h: number) => {
      if (particleCount !== undefined) return particleCount;
      const area = w * h;
      // Clamped between 60 (mobile/tablet) and 95 (desktop/4K)
      return Math.min(Math.max(Math.floor(area / 14000), 60), 95);
    };

    // Initialize particle pool with random positions and velocities
    const initParticles = () => {
      const count = getEffectiveCount(width, height);
      particles = [];

      for (let i = 0; i < count; i++) {
        // Radius between ~1.5px and 2.5px
        const radius = Math.random() * 1.0 + 1.5;
        // Slow drift velocity between -0.45 and 0.45 px/frame
        const speed = 0.45;
        const vx = (Math.random() - 0.5) * speed;
        const vy = (Math.random() - 0.5) * speed;

        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: vx === 0 ? 0.2 : vx,
          vy: vy === 0 ? 0.2 : vy,
          radius,
          baseAlpha: Math.random() * 0.35 + 0.45 // ~0.45 - 0.80 opacity
        });
      }
    };

    // Handle high-DPI (Retina) scaling and window resizing
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      // Scale canvas context for crisp rendering on HiDPI screens
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      if (particles.length === 0) {
        initParticles();
      } else {
        const targetCount = getEffectiveCount(width, height);
        if (Math.abs(particles.length - targetCount) > 15) {
          initParticles();
        } else {
          // Clamp particles inside newly resized bounds
          particles.forEach((p) => {
            if (p.x > width) p.x = Math.random() * width;
            if (p.y > height) p.y = Math.random() * height;
          });
        }
      }

      if (prefersReducedMotion) {
        renderStaticFrame();
      }
    };

    // Mouse & Touch interaction listeners
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.isHovered = true;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
      mouse.isHovered = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.isHovered = true;
      }
    };

    const handleTouchEnd = () => {
      mouse.x = null;
      mouse.y = null;
      mouse.isHovered = false;
    };

    // Initialize dimensions
    handleResize();

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });

    const maxDistSq = connectionDistance * connectionDistance;
    const mouseRadiusSq = mouseRadius * mouseRadius;

    // Detect dark or light mode for theme harmony
    const getThemeColors = () => {
      const isDark = document.documentElement.classList.contains('dark');
      
      const pColorPrefix = particleColor || (isDark ? 'rgba(226, 232, 240, ' : 'rgba(100, 116, 139, ');
      const lColorPrefix = lineColor || (isDark ? 'rgba(148, 163, 184, ' : 'rgba(148, 163, 184, ');
      const aColorPrefix = accentLineColor;

      return { pColorPrefix, lColorPrefix, aColorPrefix, isDark };
    };

    // Draw single canvas frame
    const drawNetwork = (updatePositions: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const { pColorPrefix, lColorPrefix, aColorPrefix, isDark } = getThemeColors();
      const count = particles.length;

      // 1. Update particle physics & mouse repulsion
      for (let i = 0; i < count; i++) {
        const p = particles[i];

        if (updatePositions) {
          p.x += p.vx;
          p.y += p.vy;

          // Boundary bouncing
          if (p.x - p.radius < 0) {
            p.x = p.radius;
            p.vx = -p.vx;
          } else if (p.x + p.radius > width) {
            p.x = width - p.radius;
            p.vx = -p.vx;
          }

          if (p.y - p.radius < 0) {
            p.y = p.radius;
            p.vy = -p.vy;
          } else if (p.y + p.radius > height) {
            p.y = height - p.radius;
            p.vy = -p.vy;
          }

          // Mouse repulsion force
          if (mouse.isHovered && mouse.x !== null && mouse.y !== null) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < mouseRadiusSq && distSq > 0.1) {
              const dist = Math.sqrt(distSq);
              const force = (mouseRadius - dist) / mouseRadius;
              const angle = Math.atan2(dy, dx);
              
              p.x += Math.cos(angle) * force * 1.25;
              p.y += Math.sin(angle) * force * 1.25;
            }
          }
        }
      }

      // 2. Draw inter-particle connection lines (distance-based fade)
      ctx.lineWidth = 0.9;
      const baseLineMultiplier = isDark ? 0.22 : 0.18;

      for (let i = 0; i < count; i++) {
        const p1 = particles[i];
        for (let j = i + 1; j < count; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / connectionDistance) * baseLineMultiplier;
            ctx.strokeStyle = `${lColorPrefix}${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      // 3. Draw orange accent lines from cursor to nearby particles
      if (mouse.isHovered && mouse.x !== null && mouse.y !== null) {
        ctx.lineWidth = 1.2;
        for (let i = 0; i < count; i++) {
          const p = particles[i];
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < mouseRadiusSq) {
            const dist = Math.sqrt(distSq);
            // Opacity fades gracefully up to ~0.35
            const alpha = (1 - dist / mouseRadius) * 0.35;
            ctx.strokeStyle = `${aColorPrefix}${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      // 4. Draw floating particle circles
      for (let i = 0; i < count; i++) {
        const p = particles[i];
        const alpha = isDark ? p.baseAlpha : p.baseAlpha * 0.75;
        
        ctx.fillStyle = `${pColorPrefix}${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Render single static frame when reduced motion is preferred
    const renderStaticFrame = () => {
      drawNetwork(false);
    };

    // Continuous 60fps animation loop
    const animate = () => {
      drawNetwork(true);
      animationFrameId = requestAnimationFrame(animate);
    };

    if (prefersReducedMotion) {
      renderStaticFrame();
    } else {
      animationFrameId = requestAnimationFrame(animate);
    }

    // Comprehensive unmount cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [
    particleCount,
    connectionDistance,
    mouseRadius,
    particleColor,
    lineColor,
    accentLineColor
  ]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none -z-10 w-full h-full ${className}`}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none'
      }}
    />
  );
};

export default ParticleBackground;
