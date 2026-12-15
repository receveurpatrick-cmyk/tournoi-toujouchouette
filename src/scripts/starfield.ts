// Slowly drifting starfield drawn on a fixed full-screen canvas.
export function createStarfield(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  type Star = { x: number; y: number; r: number; a: number; s: number; drift: number };
  let stars: Star[] = [];
  let frame: number | null = null;

  const stop = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  };

  const draw = () => {
    frame = null;
    context.clearRect(0, 0, innerWidth, innerHeight);
    context.fillStyle = '#d9fbff';
    for (const star of stars) {
      context.globalAlpha = star.a;
      context.beginPath();
      context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      context.fill();
      if (!reduceMotion) {
        star.x += star.s * star.drift;
        star.y += star.s;
        if (star.x > innerWidth + 2) star.x = -2;
        if (star.y > innerHeight + 2) {
          star.x = Math.random() * innerWidth;
          star.y = -2;
        }
      }
    }
    context.globalAlpha = 1;
    if (!reduceMotion && !document.hidden) frame = requestAnimationFrame(draw);
  };

  const resize = () => {
    stop();
    const scale = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    stars = Array.from({ length: Math.min(190, Math.floor((innerWidth * innerHeight) / 9000)) }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random() * 0.55 + 0.18,
      s: Math.random() * 0.09 + 0.02,
      drift: Math.random() * 0.18 + 0.24,
    }));
    draw();
  };

  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    stop();
    if (!document.hidden) draw();
  });
  resize();
}
