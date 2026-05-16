<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';

  let canvas;
  let animFrame;
  let particles = [];
  let mouse = { x: -9999, y: -9999 };
  // Reduced from 80 → 40 particles, MAX_DIST 120 → 90
  // O(n²) = 40×39/2 = 780 checks/frame instead of 3160
  const COUNT    = 40;
  const MAX_DIST = 90;
  // Throttle to 30fps — no need for 60fps on background particles
  let lastTime   = 0;
  const FPS_CAP  = 30;
  const INTERVAL = 1000 / FPS_CAP;

  class Particle {
    constructor(w, h) { this.w = w; this.h = h; this.reset(); }
    reset() {
      this.x  = Math.random() * this.w;
      this.y  = Math.random() * this.h;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.r  = Math.random() * 1.5 + 0.5;
      this.a  = Math.random() * 0.35 + 0.08;
    }
    update() {
      const dx   = this.x - mouse.x;
      const dy   = this.y - mouse.y;
      // Use squared distance — avoid sqrt until we know it's close
      const dist2 = dx * dx + dy * dy;
      if (dist2 < 8100) { // 90² — only sqrt when actually close
        const dist = Math.sqrt(dist2);
        const force = (90 - dist) / 90;
        this.vx += (dx / dist) * force * 0.3;
        this.vy += (dy / dist) * force * 0.3;
      }
      this.vx *= 0.97;
      this.vy *= 0.97;
      this.x  += this.vx;
      this.y  += this.vy;
      if (this.x < 0) this.x = this.w;
      if (this.x > this.w) this.x = 0;
      if (this.y < 0) this.y = this.h;
      if (this.y > this.h) this.y = 0;
    }
    draw(ctx) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0,220,130,${this.a})`;
      ctx.fill();
    }
  }

  function drawConnections(ctx) {
    const md2 = MAX_DIST * MAX_DIST;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d2 = dx * dx + dy * dy;
        // Skip sqrt entirely — compare squared
        if (d2 < md2) {
          const alpha = (1 - Math.sqrt(d2) / MAX_DIST) * 0.1;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0,220,130,${alpha})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function init() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2); // cap at 2x
    const w   = canvas.offsetWidth;
    const h   = canvas.offsetHeight;
    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    particles = Array.from({ length: COUNT }, () => new Particle(w, h));

    function loop(ts) {
      animFrame = requestAnimationFrame(loop);
      if (ts - lastTime < INTERVAL) return; // throttle to 30fps
      lastTime = ts;
      ctx.clearRect(0, 0, w, h);
      drawConnections(ctx);
      particles.forEach(p => { p.update(); p.draw(ctx); });
    }
    animFrame = requestAnimationFrame(loop);
  }

  let resizeTimer;
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (typeof cancelAnimationFrame !== "undefined" && animFrame) cancelAnimationFrame(animFrame);
      init();
    }, 200);
  }

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    init();
    window.addEventListener('resize', onResize, { passive: true });
    // Use window listener so mouse works outside canvas bounds too
    window.addEventListener('mousemove', e => {
      const rect = canvas?.getBoundingClientRect();
      if (rect) { mouse.x = e.clientX - rect.left; mouse.y = e.clientY - rect.top; }
    }, { passive: true });
    window.addEventListener('mouseleave', () => { mouse.x = -9999; mouse.y = -9999; }, { passive: true });
  });

  onDestroy(() => {
    if (!browser) return;
    if (typeof cancelAnimationFrame !== "undefined" && animFrame) cancelAnimationFrame(animFrame);
    clearTimeout(resizeTimer);
    window.removeEventListener('resize', onResize);
  });
</script>

<canvas bind:this={canvas} aria-hidden="true"></canvas>

<style>
  canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  @media (prefers-reduced-motion: reduce) { canvas { display: none; } }
</style>
