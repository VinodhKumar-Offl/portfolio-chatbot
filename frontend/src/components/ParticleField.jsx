import { useEffect, useRef } from 'react';
import useMotionPreference from './useMotionPreference';

const random = seed => {
  const value = Math.sin(seed * 127.1 + 78.233) * 43758.5453;
  return value - Math.floor(value);
};

export default function ParticleField() {
  const canvasRef = useRef(null);
  const reduced = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let frame = 0;
    let lastFrame = 0;
    let visible = true;

    const makeParticles = () => {
      const count = width < 760 ? 19 : 38;
      particles = Array.from({ length: count }, (_, index) => ({
        x: (0.06 + random(index + 1) * 0.88) * width,
        y: (0.07 + random(index + 101) * 0.86) * height,
        radius: 1.1 + random(index + 201) * 1.25,
        speedX: (random(index + 301) - 0.5) * 5,
        speedY: (random(index + 401) - 0.5) * 5,
        alpha: 0.25 + random(index + 501) * 0.35,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const style = getComputedStyle(canvas);
      context.fillStyle = context.strokeStyle = style.getPropertyValue('--particle-color').trim() || style.getPropertyValue('--accent').trim() || '#493da5';
      const lineSetting = style.getPropertyValue('--particle-line-strength').trim();
      const dotSetting = style.getPropertyValue('--particle-dot-strength').trim();
      const lineStrength = lineSetting === '' ? 0.15 : Number(lineSetting);
      const dotStrength = dotSetting === '' ? 1 : Number(dotSetting);

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance > 150) continue;
          context.globalAlpha = (1 - distance / 150) * lineStrength;
          context.lineWidth = 0.7;
          context.beginPath();
          context.moveTo(a.x, a.y);
          context.lineTo(b.x, b.y);
          context.stroke();
        }
        context.globalAlpha = a.alpha * dotStrength;
        context.beginPath();
        context.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      makeParticles();
      draw();
    };

    const animate = now => {
      if (!visible || document.hidden || reduced) return;
      frame = requestAnimationFrame(animate);
      if (now - lastFrame < 33) return;
      const elapsed = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
      lastFrame = now;
      for (const particle of particles) {
        particle.x += particle.speedX * elapsed;
        particle.y += particle.speedY * elapsed;
        if (particle.x < 0 || particle.x > width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > height) particle.speedY *= -1;
      }
      draw();
    };

    const updatePlayback = () => {
      cancelAnimationFrame(frame);
      const playing = visible && !document.hidden && !reduced;
      canvas.dataset.playback = playing ? 'playing' : 'paused';
      if (playing) {
        lastFrame = 0;
        frame = requestAnimationFrame(animate);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    intersectionObserver.observe(canvas);
    document.addEventListener('visibilitychange', updatePlayback);
    const themeObserver = new MutationObserver(draw);
    const portfolio = canvas.closest('.studio-portfolio');
    if (portfolio) themeObserver.observe(portfolio, { attributes: true, attributeFilter: ['class'] });
    resize();
    updatePlayback();

    return () => {
      cancelAnimationFrame(frame);
      delete canvas.dataset.playback;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener('visibilitychange', updatePlayback);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="ambient-particles" aria-hidden="true" />;
}
