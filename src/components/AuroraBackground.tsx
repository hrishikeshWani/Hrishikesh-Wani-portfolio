import { useEffect, useRef } from 'react';

export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Resize listener
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Star structure
    interface Star {
      x: number;
      y: number;
      size: number;
      alpha: number;
      speed: number;
      phase: number;
    }

    // Particle structure
    interface Particle {
      x: number;
      y: number;
      size: number;
      vx: number;
      vy: number;
      alpha: number;
      maxAlpha: number;
      phase: number;
      speed: number;
    }

    // Generate stars
    const stars: Star[] = [];
    const starCount = Math.min(100, Math.floor((width * height) / 15000));
    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.2 + 0.3,
        alpha: Math.random() * 0.7 + 0.1,
        speed: Math.random() * 0.02 + 0.005,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Generate floating particles
    const particles: Particle[] = [];
    const particleCount = 25;
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -Math.random() * 0.15 - 0.05,
        alpha: 0,
        maxAlpha: Math.random() * 0.4 + 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.01 + 0.002,
      });
    }

    // Aurora wave parameters
    let time = 0;

    // Define the colors specified in the prompt:
    // Emerald: #10B981, #6EE7B7
    // Cyan/Sky: #22D3EE, #38BDF8
    // Blue: #2563EB
    const waves = [
      {
        y: 0.15,
        amplitude: 140,
        frequency: 0.0008,
        speed: 0.0015,
        color1: 'rgba(16, 185, 129, 0.06)', // Emerald
        color2: 'rgba(34, 211, 238, 0.04)', // Cyan
        color3: 'rgba(37, 99, 235, 0.0)',   // Fade
      },
      {
        y: 0.25,
        amplitude: 180,
        frequency: 0.0006,
        speed: -0.001,
        color1: 'rgba(110, 231, 183, 0.05)', // Mint Emerald
        color2: 'rgba(56, 189, 248, 0.04)',  // Sky Blue
        color3: 'rgba(16, 185, 129, 0.0)',   // Fade
      },
      {
        y: 0.85,
        amplitude: 160,
        frequency: 0.0007,
        speed: 0.0012,
        color1: 'rgba(34, 211, 238, 0.04)', // Cyan
        color2: 'rgba(37, 99, 235, 0.04)',  // Blue
        color3: 'rgba(37, 99, 235, 0.0)',   // Fade
      },
    ];

    const drawAurora = (ctx: CanvasRenderingContext2D, t: number) => {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      waves.forEach((wave) => {
        // Draw the main auroral ribbon using a series of overlapping curves or filled polygons
        const points: { x: number; y: number }[] = [];
        const segments = 40;
        const segmentWidth = width / segments;

        for (let i = 0; i <= segments; i++) {
          const x = i * segmentWidth;
          // Complex organic motion using superposed sine waves
          const waveY =
            wave.y * height +
            Math.sin(x * wave.frequency + t * wave.speed) * wave.amplitude +
            Math.cos(x * (wave.frequency * 2.3) - t * (wave.speed * 1.5)) * (wave.amplitude * 0.4) +
            Math.sin(x * (wave.frequency * 4.7) + t * (wave.speed * 0.8)) * (wave.amplitude * 0.15);

          points.push({ x, y: waveY });
        }

        // Create elegant gradient fill
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        // Map gradient stops dynamically around the wave's center to ensure it stays near screen edges
        if (wave.y < 0.5) {
          gradient.addColorStop(0, wave.color1);
          gradient.addColorStop(0.3, wave.color2);
          gradient.addColorStop(0.7, wave.color3);
        } else {
          gradient.addColorStop(0.3, wave.color3);
          gradient.addColorStop(0.7, wave.color2);
          gradient.addColorStop(1, wave.color1);
        }

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(0, wave.y < 0.5 ? 0 : height);

        points.forEach((pt) => {
          ctx.lineTo(pt.x, pt.y);
        });

        ctx.lineTo(width, wave.y < 0.5 ? 0 : height);
        ctx.closePath();
        ctx.fill();

        // Draw a secondary, sharper glow ribbon on top
        ctx.strokeStyle = wave.color1;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          const xc = (points[i].x + points[i - 1].x) / 2;
          const yc = (points[i].y + points[i - 1].y) / 2;
          ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
        }
        ctx.stroke();
      });

      ctx.restore();
    };

    // Main animation loop
    const render = () => {
      time += 1.2;

      // Base background gradient: #030712 -> #08111F -> #0F172A
      const bgGrad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        10,
        width / 2,
        height / 2,
        Math.max(width, height)
      );
      bgGrad.addColorStop(0, '#08111f');
      bgGrad.addColorStop(0.5, '#030712');
      bgGrad.addColorStop(1, '#020408');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw Twinkling Stars
      ctx.fillStyle = '#ffffff';
      stars.forEach((star) => {
        star.phase += star.speed;
        const currentAlpha = star.alpha + Math.sin(star.phase) * 0.3;
        ctx.globalAlpha = Math.max(0.1, Math.min(1, currentAlpha));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1.0;

      // Draw Waving Aurora
      drawAurora(ctx, time);

      // Draw Twinkling Particles (Drifting dust motes)
      particles.forEach((p) => {
        p.phase += p.speed;
        p.x += p.vx;
        p.y += p.vy;

        // Reset particle position if it goes off screen
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10 || p.x > width + 10) {
          p.x = Math.random() * width;
        }

        // Twinkle/fade alpha
        p.alpha = Math.max(0, p.maxAlpha * (0.5 + Math.sin(p.phase) * 0.5));

        ctx.fillStyle = 'rgba(110, 231, 183, ' + p.alpha + ')'; // Mint emerald tone
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Canvas Renderer */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full" />

      {/* Atmospheric Grain Filter Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.025] mix-blend-overlay pointer-events-none select-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />

      {/* Radial Vignette Overlay: smooth dark borders */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_20%,rgba(3,7,18,0.8)_95%)]" />
    </div>
  );
}
