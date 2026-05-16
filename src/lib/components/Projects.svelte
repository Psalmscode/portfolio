<script>
  import { projects } from '$lib/data/portfolio.js';
  import { reveal, tilt } from '$lib/actions.js';
  import { fly, fade } from 'svelte/transition';
  import ProjectScreenshot from './ProjectScreenshot.svelte';
  import { cubicOut } from 'svelte/easing';

  const filters = ['All', 'Web', 'Open Source', 'AI', 'Data Viz', 'E-Commerce'];
  let active = 'All';
  let selected = null;

  $: filtered = active === 'All'
    ? projects
    : projects.filter(p =>
        p.category === active ||
        p.tags.includes(active.toLowerCase().replace(' ', '-'))
      );

  function openProject(p) {
    selected = p;
    document.body.style.overflow = 'hidden';
  }

  function closeProject() {
    selected = null;
    document.body.style.overflow = '';
  }

  function handleOverlayKey(e) {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') closeProject();
  }

  function handleModalKey(e) {
    if (e.key === 'Escape') closeProject();
  }
</script>

<section id="projects">
  <div class="container">
    <p class="section-label reveal" use:reveal>// featured work</p>
    <h2 class="section-title reveal" use:reveal={{ delay: 100 }}>
      Things I've<br/>
      <span class="outline">built.</span>
    </h2>

    <!-- Filter tabs -->
    <div class="filters reveal" use:reveal={{ delay: 180 }} role="group" aria-label="Filter projects by category">
      {#each filters as f}
        <button
          class="filter-btn"
          class:active={active === f}
          on:click={() => active = f}
          aria-pressed={active === f}
        >
          {f}
          {#if active === f && filtered.length !== projects.length}
            <span class="filter-count" aria-label="{filtered.length} results">{filtered.length}</span>
          {/if}
        </button>
      {/each}
    </div>

    <!-- Project grid — each card is a <button> for full a11y -->
    <div class="projects-grid" role="list">
      {#each filtered as project, i (project.id)}
        <div class="card-wrap reveal" use:reveal={{ delay: i * 80 }} use:tilt role="listitem">
          <button
            class="project-card"
            on:click={() => openProject(project)}
            aria-label="View details for {project.title}"
          >
            <!-- Screenshot + gradient overlay header -->
            <div class="card-header">
              <div class="card-screenshot" aria-hidden="true">
                <ProjectScreenshot id={project.id} gradient={project.gradient}/>
              </div>
              <div class="card-header-overlay" style="background:linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.1) 100%)">
                <div class="card-top">
                  <span class="card-year mono">{project.year}</span>
                  <span class="card-status mono" class:live={project.status==='Live'}>
                    {#if project.status === 'Live'}<span class="sdot" aria-hidden="true"></span>{/if}
                    {project.status}
                  </span>
                </div>
                <h3 class="card-title">{project.title}</h3>
                <p class="card-cat mono">{project.category}</p>
              </div>
            </div>

            <!-- Body -->
            <div class="card-body">
              <p class="card-desc">{project.description}</p>
              <div class="card-tech" aria-label="Technologies used">
                {#each project.tech.slice(0,4) as tech}
                  <span class="tag">{tech}</span>
                {/each}
                {#if project.tech.length > 4}
                  <span class="tag">+{project.tech.length - 4}</span>
                {/if}
              </div>
              <div class="card-footer">
                <span class="card-cta mono accent">
                  View details
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </span>
                <div class="card-links" role="group" aria-label="Project links">
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    class="card-icon-btn"
                    aria-label="GitHub source for {project.title}"
                    on:click|stopPropagation>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                  </a>
                  <a href={project.demo} target="_blank" rel="noopener noreferrer"
                    class="card-icon-btn"
                    aria-label="Live demo for {project.title}"
                    on:click|stopPropagation>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </button>
        </div>
      {/each}
    </div>
  </div>
</section>

<!-- ===== PROJECT MODAL ===== -->
{#if selected}
  <!-- Overlay: role=presentation + keyboard handler on close button handles dismissal -->
  <div
    class="modal-overlay"
    transition:fade={{ duration: 220 }}
    aria-hidden="true"
    on:click={closeProject}
  ><!-- intentional click-to-close --></div>

  <!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
  <div
    class="modal-container"
    role="dialog"
    aria-modal="true"
    aria-label="{selected.title} — project details"
    on:keydown={handleModalKey}
    transition:fly={{ y: 48, duration: 380, easing: cubicOut }}
  >
    <button class="modal-close" on:click={closeProject} aria-label="Close modal">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>

    <div class="modal-header" style="background:{selected.gradient}">
      <div class="modal-meta">
        <span class="mono mcat">{selected.category}</span>
        <span class="mono myear">{selected.year}</span>
      </div>
      <h2 class="modal-title">{selected.title}</h2>
    </div>

    <div class="modal-body">
      <p class="modal-desc">{selected.description}</p>

      <div class="modal-section">
        <h3 class="msec-label mono">// highlights</h3>
        <ul class="highlights" role="list">
          {#each selected.highlights as h}
            <li><span class="accent" aria-hidden="true">✓</span> {h}</li>
          {/each}
        </ul>
      </div>

      <div class="modal-section">
        <h3 class="msec-label mono">// tech stack</h3>
        <div class="modal-tech" role="list" aria-label="Technologies">
          {#each selected.tech as t}
            <span class="tag" role="listitem">{t}</span>
          {/each}
        </div>
      </div>

      <div class="modal-actions">
        <a href={selected.demo} target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          Live Demo
        </a>
        <a href={selected.github} target="_blank" rel="noopener noreferrer" class="btn btn-outline">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836a9.59 9.59 0 0 1 2.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
          Source Code
        </a>
      </div>
    </div>
  </div>
{/if}

<style>
  section { background: var(--bg-3); }

  .section-title {
    font-size: clamp(2.5rem, 5vw, 4rem);
    letter-spacing: -0.025em;
    line-height: 1;
    margin-bottom: 2.5rem;
  }
  .outline { color: transparent; -webkit-text-stroke: 1.5px var(--text-3); }

  /* Filters */
  .filters { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
  .filter-btn {
    display: flex; align-items: center; gap: 0.375rem;
    padding: 0.375rem 0.875rem;
    border-radius: 100px;
    font-family: var(--font-mono); font-size: 0.72rem;
    background: var(--surface); border: 1px solid var(--border);
    color: var(--text-2);
    transition: all 0.2s;
    cursor: pointer;
  }
  .filter-btn:hover { border-color: var(--border-strong); color: var(--text); }
  .filter-btn.active { background: var(--accent-dim); border-color: var(--accent); color: var(--accent); }
  .filter-count {
    background: var(--accent); color: #000;
    width: 16px; height: 16px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 0.6rem; font-weight: 700;
  }

  /* Grid */
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(330px, 1fr));
    gap: 1.5rem;
  }
  .card-wrap { transform-style: preserve-3d; }

  /* Card is a <button> for full keyboard/a11y */
  .project-card {
    width: 100%;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    cursor: pointer;
    text-align: left;
    transition: border-color 0.25s, box-shadow 0.25s;
    font-family: inherit;
    padding: 0;
  }
  .project-card:hover {
    border-color: var(--border-strong);
    box-shadow: 0 20px 60px rgba(0,0,0,0.28);
  }
  .project-card:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .card-header {
    position: relative;
    height: 180px;
    overflow: hidden;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  }
  .card-screenshot {
    position: absolute; inset: 0;
    overflow: hidden;
  }
  .card-header-overlay {
    position: absolute; inset: 0;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    transition: background 0.3s;
  }
  .project-card:hover .card-header-overlay {
    background: linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.25) 100%) !important;
  }
  .card-top {
    position: absolute; top: 0.875rem; left: 1rem; right: 1rem;
    display: flex; justify-content: space-between; align-items: center;
  }
  .card-year { font-size: 0.68rem; color: rgba(0,0,0,0.45); }
  .card-status {
    font-size: 0.65rem; color: rgba(0,0,0,0.5);
    display: flex; align-items: center; gap: 4px;
  }
  .sdot {
    width: 6px; height: 6px; background: rgba(0,0,0,0.5);
    border-radius: 50%;
    animation: blink 2.2s step-end infinite;
  }
  @keyframes blink { 0%,100%{opacity:.5} 50%{opacity:.15} }
  .card-title {
    font-size: 1.75rem; font-weight: 800;
    color: #fff; letter-spacing: -0.02em;
    text-shadow: 0 2px 10px rgba(0,0,0,0.2);
  }
  .card-cat {
    color: rgba(255,255,255,0.6); font-size: 0.68rem;
    letter-spacing: 0.1em; text-transform: uppercase; margin-top: 0.25rem;
  }

  .card-body { padding: 1.25rem; }
  .card-desc {
    font-size: 0.875rem; color: var(--text-2); line-height: 1.68;
    margin-bottom: 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .card-tech { display: flex; flex-wrap: wrap; gap: 0.375rem; margin-bottom: 1rem; }
  .card-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 0.875rem;
    border-top: 1px solid var(--border);
  }
  .card-cta {
    font-size: 0.72rem;
    display: flex; align-items: center; gap: 0.375rem;
  }
  .card-links { display: flex; gap: 0.5rem; }
  .card-icon-btn {
    color: var(--text-3); transition: color 0.2s;
    display: flex; align-items: center; padding: 4px;
    border-radius: 4px;
  }
  .card-icon-btn:hover { color: var(--accent); }
  .card-icon-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

  /* Modal */
  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.72);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    z-index: 200;
    cursor: pointer;
  }
  .modal-container {
    position: fixed;
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    z-index: 201;
    background: var(--bg-2);
    border: 1px solid var(--border-strong);
    border-radius: var(--radius-lg);
    width: min(600px, calc(100vw - 2rem));
    max-height: 90dvh;
    overflow-y: auto;
  }
  .modal-close {
    position: absolute; top: 1rem; right: 1rem;
    width: 32px; height: 32px;
    background: rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.1);
    border-radius: 8px; color: #fff;
    display: flex; align-items: center; justify-content: center;
    z-index: 1; cursor: pointer;
    transition: background 0.2s;
  }
  .modal-close:hover { background: rgba(0,0,0,0.55); }
  .modal-close:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

  .modal-header {
    padding: 2rem;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    position: relative;
  }
  .modal-meta { display: flex; gap: 1rem; margin-bottom: 0.75rem; align-items: center; }
  .mcat { font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.6); }
  .myear { font-size: 0.68rem; color: rgba(255,255,255,0.45); }
  .modal-title { font-size: 2.25rem; font-weight: 800; color: #fff; letter-spacing: -0.025em; }

  .modal-body { padding: 1.75rem; }
  .modal-desc { color: var(--text-2); line-height: 1.78; margin-bottom: 1.75rem; font-size: 0.9375rem; }
  .modal-section { margin-bottom: 1.5rem; }
  .msec-label { font-size: 0.68rem; letter-spacing: 0.15em; color: var(--accent); margin-bottom: 0.875rem; }
  .highlights { list-style: none; display: flex; flex-direction: column; gap: 0.5rem; }
  .highlights li { display: flex; gap: 0.625rem; font-size: 0.9rem; color: var(--text-2); align-items: flex-start; line-height: 1.55; }
  .modal-tech { display: flex; flex-wrap: wrap; gap: 0.5rem; }
  .modal-actions {
    display: flex; gap: 0.875rem; flex-wrap: wrap;
    padding-top: 1.5rem; border-top: 1px solid var(--border);
  }

  @media (max-width: 600px) {
    .projects-grid { grid-template-columns: 1fr; }
    .modal-container { top: auto; bottom: 0; left: 0; right: 0; transform: none; width: 100%; max-height: 92dvh; border-radius: var(--radius-lg) var(--radius-lg) 0 0; }
  }
</style>
