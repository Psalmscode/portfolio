<script>
  import ParticleCanvas from '$lib/components/ParticleCanvas.svelte';
  import HeroThree      from '$lib/components/HeroThree.svelte';
  import Terminal       from '$lib/components/Terminal.svelte';
  import { person }     from '$lib/data/portfolio.js';
  import { onMount }    from 'svelte';
  import { browser }    from '$app/environment';

  let visible = false;
  onMount(() => setTimeout(() => visible = true, 80));
</script>

<section class="hero" aria-label="Introduction">
  <!-- Layered backgrounds -->
  <div class="bg-grid"   aria-hidden="true"></div>
  <div class="bg-glow"   aria-hidden="true"></div>
  <ParticleCanvas />

  <!-- Three.js orb — right-side desktop only -->
  <div class="three-panel" aria-hidden="true">
    {#if browser}<HeroThree />{/if}
  </div>

  <div class="container hero-inner">
    <!-- LEFT -->
    <div class="hero-text" class:visible>

      <div class="alias-badge">
        <span class="pulse-dot" aria-hidden="true"></span>
        <span class="mono">@{person.alias}</span>
        <span class="sep" aria-hidden="true">·</span>
        <span class="mono avail">Available for work</span>
      </div>

      <h1 class="hero-name" aria-label={person.name}>
        <span class="n1">{person.name.split(' ')[0]}</span>
        <span class="n2">{person.name.split(' ')[1]}</span>
        <span class="n3">{person.name.split(' ')[2]}</span>
      </h1>

      <p class="hero-role mono">
        <span class="sym">&lt;</span><span class="rt">Fullstack</span
        ><span class="ra"> Developer</span><span class="sym"> /&gt;</span>
      </p>

      <p class="hero-tagline">{person.tagline}</p>

      <div class="hero-ctas">
        <a href="/projects" class="btn btn-primary">
          View my work
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
        </a>
        <a href="/contact" class="btn btn-outline">Hire WonderDev</a>
        <a href="/resume.pdf" download class="btn-ghost mono">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Resume.pdf
        </a>
      </div>

      <ul class="hero-socials" aria-label="Social links">
        {#each person.socials as s}
          <li>
            <a href={s.url} target="_blank" rel="noopener noreferrer"
               class="social-btn" aria-label="{s.label} profile">
              {#if s.icon === 'github'}
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
              {:else if s.icon === 'brand-twitter'}
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              {:else if s.icon === 'brand-linkedin'}
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              {:else if s.icon === 'brand-dribbble'}
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4.004-.814zm-9.96-2.772c.25-.437 3.207-5.44 8.56-7.134.144-.047.29-.09.436-.13-.28-.629-.585-1.258-.917-1.876-5.03 1.505-9.913 1.44-10.37 1.43-.002.075-.004.15-.004.226 0 2.77.997 5.313 2.636 7.285zm-2.42-9.55c.463.003 4.618.01 9.33-1.24C11.27 6.88 9.43 4.66 9.19 4.37 6.545 5.614 4.48 7.99 3.624 10.919zm7.328-7.287c.26.3 2.14 2.528 3.817 5.18 3.63-1.36 5.17-3.43 5.35-3.68C18.52 3.89 15.4 2.4 12 2.4c-.36 0-.718.02-1.07.056z"/></svg>
              {/if}
            </a>
          </li>
        {/each}
      </ul>

      <div class="scroll-hint" aria-hidden="true">
        <span class="scroll-line"></span>
        <span class="mono sl-label">SCROLL</span>
      </div>
    </div>

    <!-- RIGHT: Terminal -->
    <div class="hero-terminal" class:visible>
      <Terminal />
      <p class="terminal-hint mono" aria-hidden="true">
        <span class="accent">↑↓</span> history &nbsp;·&nbsp;
        <span class="accent">Tab</span> autocomplete &nbsp;·&nbsp;
        <span class="accent">Ctrl+L</span> clear
      </p>
    </div>
  </div>
</section>

<style>
.hero {
  min-height:100dvh;display:flex;align-items:center;
  padding-top:var(--nav-height);position:relative;overflow:hidden;
}
.bg-grid {
  position:absolute;inset:0;pointer-events:none;
  background-image:
    linear-gradient(rgba(255,255,255,.018) 1px,transparent 1px),
    linear-gradient(90deg,rgba(255,255,255,.018) 1px,transparent 1px);
  background-size:48px 48px;
  mask-image:radial-gradient(ellipse 80% 70% at 50% 50%,black 0%,transparent 100%);
}
.bg-glow {
  position:absolute;top:5%;right:0;width:600px;height:600px;pointer-events:none;
  background:radial-gradient(ellipse,rgba(0,220,130,.06) 0%,transparent 68%);
}
.three-panel {
  position:absolute;
  right:-80px;top:50%;transform:translateY(-50%);
  width:520px;height:520px;pointer-events:none;
  opacity:.85;
}
.hero-inner {
  display:grid;grid-template-columns:1fr 1fr;gap:4rem;
  align-items:center;padding-block:4rem;position:relative;z-index:1;
}

.hero-text {
  opacity:0;transform:translateY(30px);
  transition:opacity .85s var(--ease-out),transform .85s var(--ease-out);
}
.hero-text.visible{opacity:1;transform:none;}

.alias-badge {
  display:inline-flex;align-items:center;gap:.5rem;
  background:var(--accent-dim);border:1px solid rgba(0,220,130,.25);
  border-radius:100px;padding:.3rem .875rem .3rem .625rem;margin-bottom:1.75rem;
}
.pulse-dot {
  width:7px;height:7px;background:var(--accent);border-radius:50%;flex-shrink:0;
  animation:pulse 2.4s ease-in-out infinite;box-shadow:0 0 0 3px var(--accent-dim);
}
@keyframes pulse{0%,100%{box-shadow:0 0 0 3px var(--accent-dim)}50%{box-shadow:0 0 0 8px transparent}}
.alias-badge .mono:first-of-type{font-size:.78rem;color:var(--accent);font-weight:600;letter-spacing:.03em;}
.sep{color:rgba(0,220,130,.35);font-size:.9rem;}
.avail{font-size:.7rem;color:rgba(0,220,130,.7);letter-spacing:.06em;}

.hero-name {
  display:flex;flex-direction:column;
  font-size:clamp(2.8rem,6.2vw,5.5rem);font-weight:800;
  line-height:.9;letter-spacing:-.035em;margin-bottom:1.375rem;
}
.n1,.n2{color:var(--text);}
.n3{color:transparent;-webkit-text-stroke:1.5px var(--text-3);}

.hero-role{font-size:.95rem;margin-bottom:1rem;letter-spacing:.03em;}
.sym{color:var(--text-3);}.rt{color:var(--text-2);}.ra{color:var(--accent);}

.hero-tagline{font-size:1rem;color:var(--text-2);line-height:1.72;max-width:37ch;margin-bottom:2.25rem;}

.hero-ctas{display:flex;gap:.875rem;flex-wrap:wrap;margin-bottom:2.25rem;align-items:center;}
.btn-ghost{
  display:inline-flex;align-items:center;gap:.4rem;
  padding:.68rem 1.1rem;border-radius:var(--radius);
  font-size:.78rem;font-weight:500;color:var(--text-2);
  border:1px solid transparent;text-decoration:none;transition:all .22s;
  font-family:var(--font-mono);
}
.btn-ghost:hover{color:var(--accent);border-color:var(--border-strong);}

.hero-socials{display:flex;gap:.625rem;margin-bottom:2.75rem;list-style:none;padding:0;}
.social-btn{
  width:36px;height:36px;display:flex;align-items:center;justify-content:center;
  color:var(--text-3);border-radius:8px;border:1px solid var(--border);
  background:var(--surface);transition:all .2s;text-decoration:none;
}
.social-btn:hover{color:var(--accent);border-color:var(--accent);background:var(--accent-dim);transform:translateY(-2px);}
.social-btn:focus-visible{outline:2px solid var(--accent);outline-offset:2px;}

.scroll-hint{display:flex;flex-direction:column;align-items:flex-start;gap:.5rem;opacity:.4;}
.scroll-line{
  width:1px;height:44px;
  background:linear-gradient(to bottom,var(--accent),transparent);
  animation:scrollAnim 2.2s ease-in-out infinite;
}
@keyframes scrollAnim{
  0%{transform:scaleY(0);transform-origin:top}
  50%{transform:scaleY(1);transform-origin:top}
  50.01%{transform:scaleY(1);transform-origin:bottom}
  100%{transform:scaleY(0);transform-origin:bottom}
}
.sl-label{font-size:.62rem;color:var(--text-3);letter-spacing:.18em;}

.hero-terminal{
  opacity:0;transform:translateY(30px);
  transition:opacity .85s var(--ease-out) .22s,transform .85s var(--ease-out) .22s;
}
.hero-terminal.visible{opacity:1;transform:none;}
.terminal-hint{margin-top:.75rem;font-size:.67rem;color:var(--text-3);text-align:center;letter-spacing:.04em;}

@media(max-width:980px){
  .hero-inner{grid-template-columns:1fr;gap:3rem;padding-block:2.5rem 3rem;}
  .hero-name{font-size:clamp(2.75rem,10vw,4.5rem);}
  .hero-tagline{max-width:none;}
  .scroll-hint{display:none;}
  .three-panel{display:none;}
}
@media(max-width:480px){
  .hero-ctas{flex-direction:column;}
  .hero-ctas a,.hero-ctas .btn-ghost{width:100%;justify-content:center;}
}
</style>
