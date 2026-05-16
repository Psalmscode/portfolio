<script>
  import { skills, skillConnections } from '$lib/data/portfolio.js';
  import { reveal } from '$lib/actions.js';
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';

  const categories = ['all', 'frontend', 'backend', 'animation', 'database', 'devops', 'tooling'];
  const catColors = {
    frontend:  '#00dc82',
    backend:   '#a855f7',
    animation: '#f43f5e',
    database:  '#0ea5e9',
    devops:    '#ff6b35',
    tooling:   '#f59e0b',
  };

  let activeFilter = 'all';
  let hoveredSkill = null;
  let svgEl;
  let animated = false;

  $: visibleSkills = activeFilter === 'all'
    ? skills
    : skills.filter(s => s.category === activeFilter);

  $: visibleIds = new Set(visibleSkills.map(s => s.id));
  $: visibleConnections = skillConnections.filter(
    ([a, b]) => visibleIds.has(a) && visibleIds.has(b)
  );

  const skillMap = Object.fromEntries(skills.map(s => [s.id, s]));

  function getPos(id) {
    const s = skillMap[id];
    return s ? { x: s.x, y: s.y } : { x: 50, y: 50 };
  }

  onMount(() => {
    if (!browser) return;
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { animated = true; observer.disconnect(); }
    }, { threshold: 0.2 });
    if (svgEl) observer.observe(svgEl);
    return () => observer.disconnect();
  });
</script>

<section id="skills">
  <div class="container">
    <p class="section-label reveal" use:reveal>// skill constellation</p>
    <h2 class="section-heading reveal" use:reveal={{ delay: 100 }}>
      The full stack<br/>
      <span class="heading-outline">wield.</span>
    </h2>

    <!-- Category filter pills -->
    <div class="cat-filters reveal" use:reveal={{ delay: 180 }} role="group" aria-label="Filter skills by category">
      {#each categories as cat}
        <button
          class="cat-btn"
          class:active={activeFilter === cat}
          style="--cat-color: {catColors[cat] ?? 'var(--accent)'}"
          on:click={() => activeFilter = cat}
          aria-pressed={activeFilter === cat}
        >
          {#if cat !== 'all'}
            <span class="cat-dot" style="background:{catColors[cat]}"></span>
          {/if}
          {cat}
        </button>
      {/each}
    </div>

    <!-- Constellation SVG -->
    <div class="constellation-wrap reveal" use:reveal={{ delay: 250 }} bind:this={svgEl}>
      <svg
        viewBox="0 0 100 90"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Skill constellation diagram"
        role="img"
        class:animated
      >
        <!-- Connection lines -->
        {#each visibleConnections as [a, b]}
          {@const pa = getPos(a)}
          {@const pb = getPos(b)}
          <line
            x1={pa.x} y1={pa.y}
            x2={pb.x} y2={pb.y}
            class="conn-line"
            class:highlighted={hoveredSkill === a || hoveredSkill === b}
          />
        {/each}

        <!-- Skill nodes -->
        {#each visibleSkills as skill (skill.id)}
          {@const color = catColors[skill.category]}
          {@const r = 1.2 + skill.level * 0.28}
          <!-- svelte-ignore a11y-mouse-events-have-key-events -->
          <g
            class="skill-node"
            class:active={hoveredSkill === skill.id}
            transform="translate({skill.x},{skill.y})"
            on:mouseenter={() => hoveredSkill = skill.id}
            on:mouseleave={() => hoveredSkill = null}
            role="img"
            aria-label="{skill.label} — {skill.category}, level {skill.level}/5"
          >
            <!-- Glow ring -->
            <circle r={r + 1.5} fill={color} opacity="0.08" class="glow-ring" />
            <!-- Main dot -->
            <circle r={r} fill={color} opacity="0.85" class="dot" />
            <!-- Inner highlight -->
            <circle r={r * 0.4} fill="white" opacity="0.3" cy={-r * 0.3} />
            <!-- Label -->
            <text
              dy={r + 2.2}
              text-anchor="middle"
              class="skill-label"
              fill={color}
            >{skill.label}</text>
          </g>
        {/each}
      </svg>

      <!-- Hovered skill detail -->
      {#if hoveredSkill}
        {@const s = skillMap[hoveredSkill]}
        <div class="skill-tooltip" aria-live="polite">
          <span class="mono" style="color:{catColors[s.category]};font-size:.7rem">{s.category}</span>
          <strong>{s.label}</strong>
          <div class="skill-level">
            {#each Array(5) as _, i}
              <span class="lvl-dot" class:filled={i < s.level} style="background:{i < s.level ? catColors[s.category] : 'var(--border-strong)'}"></span>
            {/each}
          </div>
        </div>
      {/if}
    </div>

    <!-- Legend -->
    <div class="legend reveal" use:reveal={{ delay: 350 }} aria-label="Category legend">
      {#each Object.entries(catColors) as [cat, color]}
        <div class="legend-item">
          <span class="legend-dot" style="background:{color}"></span>
          <span class="legend-label">{cat}</span>
        </div>
      {/each}
    </div>

    <!-- Proficiency bars — key skills -->
    <div class="proficiency-grid reveal" use:reveal={{ delay: 400 }}>
      {#each skills.filter(s => s.level === 5) as skill}
        <div class="prof-row">
          <div class="prof-meta">
            <span class="prof-name">{skill.label}</span>
            <span class="mono prof-pct" style="color:{catColors[skill.category]}">100%</span>
          </div>
          <div class="prof-bar" aria-label="{skill.label} proficiency: 100%">
            <div
              class="prof-fill"
              class:animated
              style="background:{catColors[skill.category]};width:{animated ? '100%' : '0%'}"
            ></div>
          </div>
        </div>
      {/each}
      {#each skills.filter(s => s.level === 4) as skill}
        <div class="prof-row">
          <div class="prof-meta">
            <span class="prof-name">{skill.label}</span>
            <span class="mono prof-pct" style="color:{catColors[skill.category]}">80%</span>
          </div>
          <div class="prof-bar" aria-label="{skill.label} proficiency: 80%">
            <div
              class="prof-fill"
              class:animated
              style="background:{catColors[skill.category]};width:{animated ? '80%' : '0%'}"
            ></div>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  section { background: var(--bg); }

  .section-heading {
    font-size: clamp(2.25rem, 4.5vw, 3.5rem);
    letter-spacing: -0.02em;
    line-height: 1.05;
    margin-bottom: 2.25rem;
  }
  .heading-outline {
    color: transparent;
    -webkit-text-stroke: 1.5px var(--text-3);
  }

  .cat-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-bottom: 2.5rem;
  }
  .cat-btn {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.375rem 0.875rem;
    border-radius: 100px;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text-2);
    transition: all 0.2s;
    text-transform: lowercase;
    letter-spacing: 0.04em;
  }
  .cat-btn:hover { border-color: var(--cat-color, var(--accent)); color: var(--text); }
  .cat-btn.active {
    background: color-mix(in srgb, var(--cat-color, var(--accent)) 10%, transparent);
    border-color: var(--cat-color, var(--accent));
    color: var(--cat-color, var(--accent));
  }
  .cat-dot {
    width: 6px; height: 6px; border-radius: 50%;
  }

  /* Constellation */
  .constellation-wrap {
    position: relative;
    background: var(--bg-2);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    margin-bottom: 1.5rem;
  }
  svg {
    width: 100%;
    height: auto;
    display: block;
    padding: 1rem;
  }

  .conn-line {
    stroke: var(--border-strong);
    stroke-width: 0.15;
    transition: stroke 0.2s, opacity 0.2s;
    opacity: 0.4;
  }
  .conn-line.highlighted {
    stroke: var(--accent);
    opacity: 0.6;
  }

  .skill-node { cursor: pointer; }
  .dot { transition: opacity 0.2s, r 0.2s; }
  .glow-ring { transition: opacity 0.2s; }
  .skill-node.active .dot { opacity: 1; }
  .skill-node.active .glow-ring { opacity: 0.22; }

  .skill-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 1.8px;
    opacity: 0;
    transition: opacity 0.2s;
  }
  .skill-node:hover .skill-label,
  .skill-node.active .skill-label { opacity: 1; }

  /* Animate nodes on reveal */
  .skill-node {
    opacity: 0;
    transform: scale(0);
    transition: opacity 0.4s, transform 0.4s var(--ease-spring);
  }
  svg.animated .skill-node {
    opacity: 1;
    transform: scale(1);
  }
  svg.animated .skill-node:nth-child(2)  { transition-delay: 0.05s; }
  svg.animated .skill-node:nth-child(3)  { transition-delay: 0.10s; }
  svg.animated .skill-node:nth-child(4)  { transition-delay: 0.15s; }
  svg.animated .skill-node:nth-child(5)  { transition-delay: 0.20s; }
  svg.animated .skill-node:nth-child(6)  { transition-delay: 0.25s; }
  svg.animated .skill-node:nth-child(7)  { transition-delay: 0.30s; }
  svg.animated .skill-node:nth-child(8)  { transition-delay: 0.35s; }
  svg.animated .skill-node:nth-child(9)  { transition-delay: 0.40s; }
  svg.animated .skill-node:nth-child(10) { transition-delay: 0.45s; }
  svg.animated .skill-node:nth-child(11) { transition-delay: 0.50s; }
  svg.animated .skill-node:nth-child(12) { transition-delay: 0.55s; }
  svg.animated .skill-node:nth-child(13) { transition-delay: 0.60s; }
  svg.animated .skill-node:nth-child(14) { transition-delay: 0.65s; }
  svg.animated .skill-node:nth-child(15) { transition-delay: 0.70s; }
  svg.animated .skill-node:nth-child(16) { transition-delay: 0.75s; }
  svg.animated .skill-node:nth-child(17) { transition-delay: 0.80s; }
  svg.animated .skill-node:nth-child(18) { transition-delay: 0.85s; }
  svg.animated .skill-node:nth-child(19) { transition-delay: 0.90s; }
  svg.animated .skill-node:nth-child(20) { transition-delay: 0.95s; }

  .skill-tooltip {
    position: absolute;
    bottom: 1rem;
    right: 1rem;
    background: var(--surface);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius);
    padding: 0.75rem 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    pointer-events: none;
    min-width: 120px;
  }
  .skill-tooltip strong { font-size: 1rem; color: var(--text); }
  .skill-level { display: flex; gap: 4px; }
  .lvl-dot {
    width: 8px; height: 8px; border-radius: 2px;
    transition: background 0.2s;
  }

  /* Legend */
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 1.25rem;
    margin-bottom: 3rem;
    padding: 0 0.25rem;
  }
  .legend-item { display: flex; align-items: center; gap: 0.5rem; }
  .legend-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .legend-label { font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-2); }

  /* Proficiency bars */
  .proficiency-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1rem 2.5rem;
  }
  .prof-row { display: flex; flex-direction: column; gap: 0.35rem; }
  .prof-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .prof-name { font-size: 0.85rem; color: var(--text-2); }
  .prof-pct { font-size: 0.72rem; }
  .prof-bar {
    height: 3px;
    background: var(--surface-2);
    border-radius: 2px;
    overflow: hidden;
  }
  .prof-fill {
    height: 100%;
    border-radius: 2px;
    width: 0%;
    transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
  }
</style>
