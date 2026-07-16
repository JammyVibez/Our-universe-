import { useEffect, useRef } from 'react';

interface GalaxyBackgroundProps {
  currentTheme?: string;
}

export default function GalaxyBackground({ currentTheme = 'galaxy' }: GalaxyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Star configuration
    const stars: { x: number; y: number; size: number; speed: number; opacity: number; depth: number }[] = [];
    const numStars = 120;

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.05 + 0.02,
        opacity: Math.random() * 0.7 + 0.3,
        depth: Math.random() * 1.5 + 0.5, // Parallax depth factor
      });
    }

    // Golden dust configuration
    const dustParticles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number; speedAlpha: number }[] = [];
    const numDust = 40;

    for (let i = 0; i < numDust; i++) {
      dustParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.1,
        speedAlpha: Math.random() * 0.005 + 0.002,
      });
    }

    const themeColors: Record<string, {
      bg: string;
      glow1: string;
      glow2: string;
      moonGlow: string;
      moonBody: string;
      moonShadow: string;
      dustPrefix: string;
    }> = {
      galaxy: {
        bg: '#050505',
        glow1: 'rgba(212, 175, 55, 0.06)',
        glow2: 'rgba(255, 214, 231, 0.02)',
        moonGlow: 'rgba(246, 211, 101, 0.3)',
        moonBody: '#F6D365',
        moonShadow: '#D4AF37',
        dustPrefix: 'rgba(246, 211, 101, '
      },
      golden: {
        bg: '#080602',
        glow1: 'rgba(212, 175, 55, 0.12)',
        glow2: 'rgba(251, 191, 36, 0.04)',
        moonGlow: 'rgba(251, 191, 36, 0.35)',
        moonBody: '#F59E0B',
        moonShadow: '#D4AF37',
        dustPrefix: 'rgba(212, 175, 55, '
      },
      rosegold: {
        bg: '#0c0507',
        glow1: 'rgba(244, 63, 94, 0.08)',
        glow2: 'rgba(190, 24, 74, 0.04)',
        moonGlow: 'rgba(251, 113, 133, 0.3)',
        moonBody: '#FB7185',
        moonShadow: '#F43F5E',
        dustPrefix: 'rgba(251, 113, 133, '
      },
      ocean: {
        bg: '#010610',
        glow1: 'rgba(14, 165, 233, 0.12)',
        glow2: 'rgba(20, 184, 166, 0.04)',
        moonGlow: 'rgba(56, 189, 248, 0.3)',
        moonBody: '#38BDF8',
        moonShadow: '#0EA5E9',
        dustPrefix: 'rgba(56, 189, 248, '
      },
      cherry: {
        bg: '#0c0205',
        glow1: 'rgba(236, 72, 153, 0.1)',
        glow2: 'rgba(253, 164, 186, 0.05)',
        moonGlow: 'rgba(244, 114, 182, 0.35)',
        moonBody: '#F472B6',
        moonShadow: '#EC4899',
        dustPrefix: 'rgba(244, 114, 182, '
      },
      christmas: {
        bg: '#020a04',
        glow1: 'rgba(220, 38, 38, 0.12)',
        glow2: 'rgba(16, 185, 129, 0.06)',
        moonGlow: 'rgba(251, 191, 36, 0.35)',
        moonBody: '#FBBF24',
        moonShadow: '#10B981',
        dustPrefix: 'rgba(239, 68, 68, '
      },
      birthday: {
        bg: '#08010c',
        glow1: 'rgba(168, 85, 247, 0.12)',
        glow2: 'rgba(236, 72, 153, 0.08)',
        moonGlow: 'rgba(192, 132, 252, 0.35)',
        moonBody: '#C084FC',
        moonShadow: '#A855F7',
        dustPrefix: 'rgba(192, 132, 252, '
      },
      minimal: {
        bg: '#040404',
        glow1: 'rgba(255, 255, 255, 0.03)',
        glow2: 'rgba(255, 255, 255, 0.01)',
        moonGlow: 'rgba(229, 231, 235, 0.15)',
        moonBody: '#E5E7EB',
        moonShadow: '#9CA3AF',
        dustPrefix: 'rgba(229, 231, 235, '
      },
      dark: {
        bg: '#010102',
        glow1: 'rgba(79, 70, 229, 0.06)',
        glow2: 'rgba(59, 130, 246, 0.02)',
        moonGlow: 'rgba(129, 140, 248, 0.2)',
        moonBody: '#818CF8',
        moonShadow: '#6366F1',
        dustPrefix: 'rgba(99, 102, 241, '
      },
    };

    const colors = themeColors[currentTheme] || themeColors.galaxy;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX - width / 2) / (width / 2);
      mouseRef.current.targetY = (e.clientY - height / 2) / (height / 2);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, width, height);

      // Render Aurora Background Gradient
      const radialGlow = ctx.createRadialGradient(
        width / 2 + mouseRef.current.x * 50,
        height * 0.2 + mouseRef.current.y * 30,
        10,
        width / 2 + mouseRef.current.x * 100,
        height * 0.3 + mouseRef.current.y * 50,
        Math.max(width, height) * 0.6
      );
      radialGlow.addColorStop(0, colors.glow1);
      radialGlow.addColorStop(0.3, colors.glow2);
      radialGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = radialGlow;
      ctx.fillRect(0, 0, width, height);

      // Render Crescent Moon (except in minimal if we want to keep it simple, but let's keep it beautifully styled)
      ctx.save();
      const moonX = width * 0.85 - mouseRef.current.x * 20;
      const moonY = height * 0.15 - mouseRef.current.y * 15;
      
      // Moon Glow
      const moonGlow = ctx.createRadialGradient(moonX, moonY, 1, moonX, moonY, 40);
      moonGlow.addColorStop(0, colors.moonGlow);
      moonGlow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = moonGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 40, 0, Math.PI * 2);
      ctx.fill();

      // Moon Body (crescent drawing)
      ctx.fillStyle = colors.moonBody;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 20, Math.PI * 0.15, Math.PI * 1.4);
      // Curve back
      ctx.arc(moonX + 8, moonY - 4, 17, Math.PI * 1.55, Math.PI * 0.3, true);
      ctx.closePath();
      ctx.shadowColor = colors.moonShadow;
      ctx.shadowBlur = 15;
      ctx.fill();
      ctx.restore();

      // Render stars with parallax
      for (const star of stars) {
        const px = star.x + mouseRef.current.x * 15 * star.depth;
        const py = star.y + mouseRef.current.y * 15 * star.depth;

        star.opacity += (Math.random() - 0.5) * 0.04;
        if (star.opacity < 0.2) star.opacity = 0.2;
        if (star.opacity > 0.9) star.opacity = 0.9;

        // In minimal theme, make stars pure white/subtle
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.beginPath();
        ctx.arc(px, py, star.size, 0, Math.PI * 2);
        ctx.fill();

        star.x += star.speed;
        if (star.x > width) star.x = 0;
      }

      // Render theme-colored dust particles
      for (const dust of dustParticles) {
        const dx = dust.x + mouseRef.current.x * 25;
        const dy = dust.y + mouseRef.current.y * 25;

        dust.alpha += dust.speedAlpha;
        if (dust.alpha > 0.6 || dust.alpha < 0.05) {
          dust.speedAlpha = -dust.speedAlpha;
        }

        ctx.fillStyle = `${colors.dustPrefix}${Math.max(0, dust.alpha)})`;
        ctx.beginPath();
        ctx.arc(dx, dy, dust.size, 0, Math.PI * 2);
        ctx.fill();

        dust.x += dust.vx;
        dust.y += dust.vy;

        if (dust.x < 0) dust.x = width;
        if (dust.x > width) dust.x = 0;
        if (dust.y < 0) dust.y = height;
        if (dust.y > height) dust.y = 0;
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, [currentTheme]);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
}
