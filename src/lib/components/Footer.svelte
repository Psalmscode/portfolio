<script>
  import { person } from '$lib/data/portfolio.js';
  const year = new Date().getFullYear();
</script>

<footer>
  <div class="container footer-inner">
    <div class="footer-left">
      <a href="/" class="footer-logo" aria-label="Back to top">
        <span class="bracket">[</span>wd<span class="bracket">]</span>
      </a>
      <p class="footer-sub mono">
        {person.alias} · {person.name}
      </p>
    </div>

    <div class="footer-center mono">
      <span class="footer-status">
        <span class="live-dot"></span>
        All systems operational
      </span>
    </div>

    <div class="footer-right mono">
      <span>© {year} · Built with</span>
      <span class="built-with">
        <span class="svelte-badge">Svelte</span>
        &amp;
        <span style="color:var(--accent)">❤</span>
      </span>
    </div>
  </div>

  <div class="footer-bottom">
    <div class="container">
      <p class="mono">
        <span style="color:var(--text-3)">Made in Nigeria 🇳🇬</span>
        &nbsp;·&nbsp;
        <a href="mailto:{person.email}" style="color:var(--text-2);transition:color .2s" 
           on:mouseenter={e => e.target.style.color='var(--accent)'}
           on:mouseleave={e => e.target.style.color='var(--text-2)'}>
          {person.email}
        </a>
      </p>
    </div>
  </div>
</footer>

<style>
  footer {
    border-top: 1px solid var(--border);
    background: var(--bg);
  }

  .footer-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-block: 2rem;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .footer-logo {
    font-family: var(--font-mono);
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--text);
    transition: color 0.2s;
    display: block;
    margin-bottom: 0.25rem;
  }
  .footer-logo:hover { color: var(--accent); }
  .bracket { color: var(--accent); }
  .footer-sub { font-size: 0.7rem; color: var(--text-3); letter-spacing: 0.05em; }

  .footer-center {
    font-size: 0.72rem;
    color: var(--text-3);
  }
  .footer-status { display: flex; align-items: center; gap: 0.5rem; }
  .live-dot {
    width: 6px; height: 6px;
    background: var(--accent);
    border-radius: 50%;
    animation: livePulse 2.5s ease-in-out infinite;
    box-shadow: 0 0 0 2px var(--accent-dim);
  }
  @keyframes livePulse {
    0%,100%{ box-shadow: 0 0 0 2px var(--accent-dim); }
    50%{ box-shadow: 0 0 0 5px transparent; }
  }

  .footer-right {
    font-size: 0.72rem;
    color: var(--text-3);
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 0.2rem;
  }
  .built-with { display: flex; align-items: center; gap: 0.3rem; }
  .svelte-badge {
    color: #ff3e00;
    font-weight: 600;
  }

  .footer-bottom {
    border-top: 1px solid var(--border);
    padding-block: 1rem;
  }
  .footer-bottom p {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    color: var(--text-3);
  }

  @media (max-width: 600px) {
    .footer-inner { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
    .footer-right { align-items: flex-start; }
  }
</style>
