<script>
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { theme } from '$lib/stores/theme.js';
  import { accent, ACCENT_PRESETS } from '$lib/stores/accent.js';
  import { onMount } from 'svelte';

  let scrolled     = false;
  let menuOpen     = false;
  let paletteOpen  = false;
  let transitioning = false;

  const navLinks = [
    { href: '/',        label: 'home'     },
    { href: '/about',   label: 'about'    },
    { href: '/projects',label: 'projects' },
    { href: '/skills',  label: 'skills'   },
    { href: '/contact', label: 'contact'  },
  ];

  $: active = $page.url.pathname;

  onMount(() => {
    const onScroll = () => { scrolled = window.scrollY > 40; };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });

  function toggleTheme() {
    transitioning = true;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      theme.toggle();
      setTimeout(() => transitioning = false, 480);
    }));
  }

  function handleNavClick(e, href) {
    e.preventDefault();
    menuOpen = false;
    goto(href);
  }

  function pickAccent(color) {
    accent.set(color);
    paletteOpen = false;
  }

  // Close palette on outside click
  function onBodyClick(e) {
    if (!e.target.closest('.accent-picker')) paletteOpen = false;
  }
</script>

<svelte:window on:click={onBodyClick}/>

<!-- Animated theme overlay -->
<div class="theme-overlay" class:active={transitioning} aria-hidden="true"></div>

<nav class="nav" class:scrolled aria-label="Main navigation">
  <div class="nav-inner container">

    <!-- Logo -->
    <a href="/" class="nav-logo" aria-label="WonderDev home">
      <span class="lb">[</span>WonderDev<span class="lb">]</span>
    </a>

    <!-- Desktop links -->
    <ul class="nav-links" role="list">
      {#each navLinks as link, i}
        <li>
          <a
            href={link.href}
            class="nav-link"
            class:active={active === link.href}
            on:click={(e) => handleNavClick(e, link.href)}
            aria-current={active === link.href ? 'page' : undefined}
          >
            <span class="nav-num" aria-hidden="true">0{i+1}.</span>
            {link.label}
          </a>
        </li>
      {/each}
    </ul>

    <div class="nav-actions">

      <!-- Accent colour picker -->
      <div class="accent-picker">
        <button
          class="icon-btn accent-btn"
          on:click|stopPropagation={() => paletteOpen = !paletteOpen}
          aria-label="Change accent colour"
          aria-expanded={paletteOpen}
          title="Accent colour"
        >
          <span class="current-dot" style="background:{$accent}" aria-hidden="true"></span>
        </button>
        {#if paletteOpen}
          <div class="palette-popup" role="dialog" aria-label="Accent colour picker">
            <p class="palette-label mono">accent color</p>
            <div class="palette-swatches">
              {#each ACCENT_PRESETS as preset}
                <button
                  class="swatch"
                  class:selected={$accent === preset.value}
                  style="background:{preset.value}"
                  on:click={() => pickAccent(preset.value)}
                  aria-label="Set accent to {preset.label}"
                  title={preset.label}
                ></button>
              {/each}
            </div>
          </div>
        {/if}
      </div>

      <!-- Theme toggle -->
      <button
        class="icon-btn"
        on:click={toggleTheme}
        aria-label="Switch to {$theme === 'dark' ? 'light' : 'dark'} mode"
      >
        {#if $theme === 'dark'}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1"  x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        {:else}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        {/if}
      </button>

      <!-- Resume -->
      <a href="/resume.pdf" download class="btn btn-outline nav-resume" aria-label="Download resume">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        Resume
      </a>

      <!-- Mobile menu button -->
      <button
        class="menu-btn" class:open={menuOpen}
        on:click={() => menuOpen = !menuOpen}
        aria-label="{menuOpen ? 'Close' : 'Open'} menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
      >
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>

  <!-- Mobile menu -->
  {#if menuOpen}
    <div id="mobile-menu" class="mobile-menu" role="dialog" aria-label="Mobile navigation" aria-modal="true">
      <ul role="list">
        {#each navLinks as link, i}
          <li style="--i:{i}">
            <a href={link.href} on:click={(e) => handleNavClick(e, link.href)}
               aria-current={active === link.href ? 'page' : undefined}>
              <span class="num" aria-hidden="true">0{i+1}.</span> {link.label}
            </a>
          </li>
        {/each}
        <li style="--i:5">
          <a href="/resume.pdf" download>↓ resume.pdf</a>
        </li>
      </ul>
    </div>
  {/if}
</nav>

<style>
  .theme-overlay {
    position:fixed;inset:0;background:var(--bg);z-index:9998;
    pointer-events:none;opacity:0;
  }
  .theme-overlay.active { animation:themeFlash .45s ease forwards; }
  @keyframes themeFlash { 0%{opacity:.85} 100%{opacity:0} }

  .nav {
    position:fixed;top:0;left:0;right:0;height:var(--nav-height);
    z-index:100;transition:background .3s,border-color .3s;
  }
  .nav.scrolled {
    background:color-mix(in srgb,var(--bg) 82%,transparent);
    backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
    border-bottom:1px solid var(--border);
  }
  .nav-inner {
    height:100%;display:flex;align-items:center;
    justify-content:space-between;gap:2rem;
  }
  .nav-logo {
    font-family:var(--font-mono);font-size:.95rem;font-weight:700;
    color:var(--text);letter-spacing:.04em;transition:color .2s;flex-shrink:0;
    text-decoration:none;
  }
  .nav-logo:hover { color:var(--accent); }
  .lb { color:var(--accent); }

  .nav-links { display:flex;list-style:none;gap:.125rem;align-items:center; }
  .nav-link {
    font-family:var(--font-mono);font-size:.78rem;color:var(--text-2);
    padding:.5rem .8rem;border-radius:6px;
    transition:color .2s,background .2s;
    display:flex;align-items:center;gap:.3rem;text-decoration:none;
  }
  .nav-link:hover,.nav-link.active { color:var(--accent);background:var(--accent-dim); }
  .nav-num { color:var(--accent);font-size:.68rem;opacity:.65; }

  .nav-actions { display:flex;align-items:center;gap:.625rem; }

  .icon-btn {
    width:36px;height:36px;border-radius:8px;
    background:var(--surface);border:1px solid var(--border);
    color:var(--text-2);display:flex;align-items:center;justify-content:center;
    transition:all .2s;cursor:pointer;flex-shrink:0;
  }
  .icon-btn:hover { border-color:var(--accent);color:var(--accent);background:var(--accent-dim); }
  .icon-btn:focus-visible { outline:2px solid var(--accent);outline-offset:2px; }

  /* Accent picker */
  .accent-picker { position:relative; }
  .accent-btn { padding:0; }
  .current-dot {
    width:14px;height:14px;border-radius:50%;
    border:2px solid rgba(255,255,255,.2);
    transition:background .3s;display:block;
  }
  .palette-popup {
    position:absolute;top:calc(100% + .75rem);right:0;
    background:var(--surface);border:1px solid var(--border-strong);
    border-radius:var(--radius-lg);padding:1rem;min-width:160px;
    box-shadow:0 16px 40px rgba(0,0,0,.4);z-index:200;
  }
  .palette-label {
    font-size:.62rem;letter-spacing:.1em;text-transform:uppercase;
    color:var(--text-3);margin-bottom:.75rem;
  }
  .palette-swatches { display:flex;flex-wrap:wrap;gap:.5rem; }
  .swatch {
    width:26px;height:26px;border-radius:50%;border:2px solid transparent;
    cursor:pointer;transition:transform .2s,border-color .2s;
  }
  .swatch:hover { transform:scale(1.15); }
  .swatch.selected { border-color:var(--text);transform:scale(1.15); }
  .swatch:focus-visible { outline:2px solid var(--text);outline-offset:2px; }

  .nav-resume { padding:.5rem .875rem;font-size:.75rem; }

  .menu-btn {
    display:none;flex-direction:column;gap:5px;
    width:36px;height:36px;background:var(--surface);
    border:1px solid var(--border);border-radius:8px;
    align-items:center;justify-content:center;padding:0;cursor:pointer;
  }
  .menu-btn span {
    display:block;width:16px;height:1.5px;background:var(--text-2);
    border-radius:1px;transition:all .3s;transform-origin:center;
  }
  .menu-btn.open span:nth-child(1) { transform:rotate(45deg) translate(4.5px,4.5px); }
  .menu-btn.open span:nth-child(2) { opacity:0; }
  .menu-btn.open span:nth-child(3) { transform:rotate(-45deg) translate(4.5px,-4.5px); }

  .mobile-menu {
    position:absolute;top:100%;left:0;right:0;
    background:color-mix(in srgb,var(--bg) 96%,transparent);
    backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);
    border-bottom:1px solid var(--border);
    padding:1.25rem 1.5rem;display:none;
  }
  .mobile-menu ul { list-style:none; }
  .mobile-menu li {
    animation:slideIn .3s var(--ease-out) both;
    animation-delay:calc(var(--i)*.06s);
  }
  .mobile-menu a {
    display:flex;align-items:center;gap:.75rem;
    padding:.875rem 0;font-family:var(--font-mono);font-size:.95rem;
    color:var(--text-2);border-bottom:1px solid var(--border);
    transition:color .2s;text-decoration:none;
  }
  .mobile-menu a:hover,.mobile-menu a[aria-current="page"] { color:var(--accent); }
  .mobile-menu .num { color:var(--accent);font-size:.7rem; }
  @keyframes slideIn { from{opacity:0;transform:translateY(-8px)} to{opacity:1;transform:none} }

  @media(max-width:860px) {
    .nav-links,.nav-resume { display:none; }
    .menu-btn { display:flex; }
    .mobile-menu { display:block; }
  }
</style>
