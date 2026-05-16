<script>
  import { person, experience } from '$lib/data/portfolio.js';
  import { reveal } from '$lib/actions.js';
</script>

<section id="about">
  <div class="container about-inner">

    <!-- LEFT: bio from data -->
    <div class="about-bio">
      <p class="section-label reveal" use:reveal>// about me</p>

      <h2 class="about-heading reveal" use:reveal={{ delay: 100 }}>
        Fullstack.<br/>
        Architect.<br/>
        <span class="heading-outline">Builder.</span>
      </h2>

      <div class="bio-content reveal" use:reveal={{ delay: 200 }}>
        {#each person.bio as para}
          <p>{para}</p>
        {/each}
      </div>

      <!-- Stats from data -->
      <div class="stats reveal" use:reveal={{ delay: 300 }}>
        {#each person.stats as stat}
          <div class="stat">
            <span class="stat-num accent mono">{stat.num}</span>
            <span class="stat-label">{stat.label}</span>
          </div>
        {/each}
      </div>
    </div>

    <!-- RIGHT: experience timeline -->
    <div class="timeline-wrap">
      <p class="section-label reveal" use:reveal={{ delay: 150 }}>// experience</p>
      <div class="timeline" role="list">
        {#each experience as item, i}
          <div
            class="timeline-item reveal"
            use:reveal={{ delay: 200 + i * 100 }}
            role="listitem"
          >
            <div class="timeline-connector" aria-hidden="true">
              <div class="timeline-dot" class:edu={item.type === 'education'}></div>
              {#if i < experience.length - 1}
                <div class="timeline-line"></div>
              {/if}
            </div>
            <div class="timeline-content">
              <div class="timeline-meta">
                <span class="commit-hash mono" aria-label="commit {item.hash}">{item.hash}</span>
                <span class="timeline-period mono">{item.period}</span>
              </div>
              <h3 class="timeline-role">{item.role}</h3>
              <p class="timeline-company accent mono">{item.company}</p>
              <p class="timeline-desc">{item.description}</p>
            </div>
          </div>
        {/each}
      </div>
    </div>

  </div>
</section>

<style>
  section { background: var(--bg-2); }

  .about-inner {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6rem;
    align-items: start;
  }

  .about-heading {
    font-size: clamp(2.25rem, 4.5vw, 3.5rem);
    letter-spacing: -0.02em;
    line-height: 1.05;
    margin-bottom: 2rem;
  }
  .heading-outline {
    color: transparent;
    -webkit-text-stroke: 1.5px var(--text-3);
  }

  .bio-content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 2.5rem;
  }
  .bio-content p {
    font-size: 0.9375rem;
    color: var(--text-2);
    line-height: 1.78;
  }

  .stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
    padding-top: 2rem;
    border-top: 1px solid var(--border);
  }
  .stat { display: flex; flex-direction: column; gap: 0.3rem; }
  .stat-num { font-size: 2rem; font-weight: 700; letter-spacing: -0.02em; }
  .stat-label { font-size: 0.8rem; color: var(--text-3); }

  /* Timeline */
  .timeline { display: flex; flex-direction: column; }
  .timeline-item {
    display: grid;
    grid-template-columns: 24px 1fr;
    gap: 1.25rem;
    padding-bottom: 2.5rem;
  }
  .timeline-connector {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  .timeline-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    background: var(--text-3);
    flex-shrink: 0;
    transition: background 0.3s;
    box-shadow: 0 0 0 3px var(--border);
  }
  .timeline-dot.edu { background: var(--accent-2); }
  .timeline-item:hover .timeline-dot { background: var(--accent); box-shadow: 0 0 0 4px var(--accent-dim); }
  .timeline-line {
    width: 1px; flex: 1;
    background: var(--border);
    margin-top: 6px;
  }
  .timeline-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  .commit-hash {
    font-size: 0.68rem;
    color: var(--text-3);
    background: var(--surface);
    padding: 0.15rem 0.5rem;
    border-radius: 4px;
    border: 1px solid var(--border);
  }
  .timeline-period {
    font-size: 0.7rem;
    color: var(--text-3);
    letter-spacing: 0.05em;
  }
  .timeline-role {
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--text);
    margin-bottom: 0.25rem;
  }
  .timeline-company { font-size: 0.8rem; margin-bottom: 0.75rem; }
  .timeline-desc { font-size: 0.875rem; color: var(--text-2); line-height: 1.72; }

  @media (max-width: 900px) {
    .about-inner { grid-template-columns: 1fr; gap: 3rem; }
  }
</style>
