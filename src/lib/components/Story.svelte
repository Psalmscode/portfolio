<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import { reveal } from '$lib/actions.js';

  const chapters = [
    {
      num: '01',
      label: 'Philosophy',
      title: 'Own the whole stack.',
      body: 'Frontend or backend — great engineering lives everywhere. I build full products: the schema, the API, the UI, the deployment. Each layer matters as much as the last.',
      accent: '#00dc82',
      symbol: '{ }',
    },
    {
      num: '02',
      label: 'Approach',
      title: 'Performance is a feature.',
      body: "A beautiful interface that's slow is a broken interface. I obsess over Core Web Vitals, bundle sizes, and rendering budgets — because users feel it even when they can't name it.",
      accent: '#7c3aed',
      symbol: '⚡',
    },
    {
      num: '03',
      label: 'Values',
      title: 'Accessibility is non-negotiable.',
      body: "If someone can't use what I build, I haven't finished building it. WCAG compliance, semantic HTML, and keyboard navigation aren't checklists — they're part of the craft.",
      accent: '#0ea5e9',
      symbol: '♿',
    },
    {
      num: '04',
      label: 'Mission',
      title: "Ship. Iterate. Deploy.",
      body: "Ideas are worthless without shipping. I move fast, test early, and deploy often. WonderDev is a standard: every product I touch should make users pause and ask — how did they build this?",
      accent: '#ff6b35',
      symbol: '✦',
    },
  ];

  let activeChapter = 0;
  let sectionEl;
  let chapterEls = [];

  onMount(() => {
    if (!browser) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      activeChapter = 0;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const idx = parseInt(e.target.dataset.idx);
            if (!isNaN(idx)) activeChapter = idx;
          }
        });
      },
      { threshold: 0.6 }
    );

    chapterEls.forEach(el => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  });
</script>

<section class="story" aria-label="WonderDev philosophy" bind:this={sectionEl}>
  <div class="container story-inner">

    <!-- Sticky left panel -->
    <div class="story-left" aria-hidden="true">
      <div class="story-num mono">{chapters[activeChapter].num} / {String(chapters.length).padStart(2,'0')}</div>
      <div class="story-symbol" style="color:{chapters[activeChapter].accent}">
        {chapters[activeChapter].symbol}
      </div>
      <div class="progress-track">
        {#each chapters as _, i}
          <div
            class="progress-pip"
            class:active={i === activeChapter}
            class:done={i < activeChapter}
            style="background:{i <= activeChapter ? chapters[i].accent : 'var(--border-strong)'}"
          ></div>
        {/each}
      </div>
      <p class="story-label mono" style="color:{chapters[activeChapter].accent}">
        {chapters[activeChapter].label}
      </p>
    </div>

    <!-- Scrollable right chapters -->
    <div class="story-chapters">
      {#each chapters as ch, i}
        <div
          class="chapter"
          data-idx={i}
          bind:this={chapterEls[i]}
          aria-label="Chapter {ch.num}: {ch.label}"
        >
          <div class="ch-badge mono" style="color:{ch.accent};border-color:{ch.accent}20">
            {ch.num} — {ch.label}
          </div>
          <h3 class="ch-title">{ch.title}</h3>
          <p class="ch-body">{ch.body}</p>
          <div class="ch-divider" style="background:{ch.accent}30"></div>
        </div>
      {/each}
    </div>

  </div>
</section>

<style>
  .story {
    background: var(--bg);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    overflow: hidden;
  }

  .story-inner {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 6rem;
    align-items: start;
    padding-block: var(--section-pad);
  }

  /* Sticky left panel */
  .story-left {
    position: sticky;
    top: calc(var(--nav-height) + 3rem);
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    align-items: flex-start;
  }
  .story-num {
    font-size: 0.68rem;
    color: var(--text-3);
    letter-spacing: 0.15em;
  }
  .story-symbol {
    font-size: 3rem;
    line-height: 1;
    transition: color 0.5s ease, transform 0.5s ease;
    transform: scale(1);
  }
  .story-symbol:hover { transform: scale(1.1) rotate(5deg); }

  .progress-track {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .progress-pip {
    width: 28px;
    height: 3px;
    border-radius: 2px;
    transition: background 0.4s ease, width 0.4s ease;
  }
  .progress-pip.active { width: 44px; }

  .story-label {
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    transition: color 0.4s ease;
  }

  /* Chapters */
  .story-chapters {
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .chapter {
    padding: 5rem 0;
    min-height: 60vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.5rem;
  }
  .chapter:first-child { padding-top: 2rem; }
  .chapter:last-child  { padding-bottom: 2rem; }

  .ch-badge {
    display: inline-flex;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 0.25rem 0.75rem;
    border-radius: 100px;
    border: 1px solid currentColor;
    width: fit-content;
  }

  .ch-title {
    font-size: clamp(1.75rem, 3.5vw, 2.75rem);
    font-weight: 800;
    color: var(--text);
    line-height: 1.08;
    letter-spacing: -0.025em;
  }

  .ch-body {
    font-size: 1.05rem;
    color: var(--text-2);
    line-height: 1.8;
    max-width: 52ch;
  }

  .ch-divider {
    height: 1px;
    width: 100%;
    margin-top: 1rem;
  }

  @media (max-width: 768px) {
    .story-inner {
      grid-template-columns: 1fr;
      gap: 0;
    }
    .story-left {
      position: relative;
      top: auto;
      flex-direction: row;
      align-items: center;
      gap: 1rem;
      padding: 2rem 0 1rem;
      flex-wrap: wrap;
    }
    .story-symbol { font-size: 1.75rem; }
    .progress-track { flex-direction: row; }
    .progress-pip.active { width: 28px; height: 5px; }
    .chapter { min-height: auto; padding: 3rem 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .story-symbol, .progress-pip, .story-label { transition: none; }
  }
</style>
