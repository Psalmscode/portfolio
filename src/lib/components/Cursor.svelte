<script>
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';

  let x = -100, y = -100;
  let lx = -100, ly = -100;
  let dotX = -100, dotY = -100;
  let hovered = false;
  let clicked = false;
  let visible = false;
  let frame;

  function lerp(a, b, t) { return a + (b - a) * t; }

  function loop() {
    lx = lerp(lx, x, 0.12);
    ly = lerp(ly, y, 0.12);
    dotX = lerp(dotX, x, 0.55);
    dotY = lerp(dotY, y, 0.55);
    frame = requestAnimationFrame(loop);
  }

  function onMove(e) {
    x = e.clientX; y = e.clientY;
    if (!visible) visible = true;
  }

  function onEnter(e) {
    const t = e.target;
    if (t.matches('a, button, [role="button"], input, textarea, select, label, [tabindex]')) {
      hovered = true;
    }
  }
  function onLeave(e) {
    const t = e.target;
    if (t.matches('a, button, [role="button"], input, textarea, select, label, [tabindex]')) {
      hovered = false;
    }
  }

  function onDown() { clicked = true; }
  function onUp()   { clicked = false; }

  onMount(() => {
    // Only on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('mouseup', onUp);
    document.documentElement.style.cursor = 'none';
    loop();
  });

  onDestroy(() => {
    if (!browser) return;
    cancelAnimationFrame(frame);
    document.documentElement.style.cursor = '';
    document.removeEventListener('mousemove', onMove);
    document.removeEventListener('mouseover', onEnter);
    document.removeEventListener('mouseout', onLeave);
    document.removeEventListener('mousedown', onDown);
    document.removeEventListener('mouseup', onUp);
  });

  $: ringStyle = `transform: translate(${lx - 20}px, ${ly - 20}px) scale(${hovered ? 1.7 : clicked ? 0.8 : 1}); opacity: ${visible ? 1 : 0};`;
  $: dotStyle  = `transform: translate(${dotX - 4}px, ${dotY - 4}px); opacity: ${visible ? 1 : 0};`;
</script>

<div class="cursor-ring" style={ringStyle} aria-hidden="true"></div>
<div class="cursor-dot"  style={dotStyle}  aria-hidden="true"></div>

<style>
  .cursor-ring, .cursor-dot {
    position: fixed;
    top: 0; left: 0;
    pointer-events: none;
    z-index: 9999;
    border-radius: 50%;
    will-change: transform;
    transition: opacity 0.3s;
  }
  .cursor-ring {
    width: 40px; height: 40px;
    border: 1.5px solid rgba(0, 220, 130, 0.6);
    transition: transform 0s, opacity 0.3s, border-color 0.2s;
  }
  .cursor-dot {
    width: 8px; height: 8px;
    background: var(--accent);
    transition: transform 0s, opacity 0.3s;
  }

  @media (pointer: coarse), (prefers-reduced-motion: reduce) {
    .cursor-ring, .cursor-dot { display: none; }
  }
</style>
