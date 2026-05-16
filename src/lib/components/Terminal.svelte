<script>
  import { onMount, afterUpdate } from 'svelte';

  let inputVal = '';
  let lines = [];
  let inputEl;
  let outputEl;
  let cmdHistory = [];
  let histIdx = -1;
  let booted = false;
  let focused = false;

  const COMMANDS = {
    help: () => [
      { t: 'header', v: 'Available commands' },
      { t: 'table', rows: [
        ['help',           'Show this message'],
        ['whoami',         'About the developer'],
        ['ls',             'List all sections'],
        ['ls projects',    'List projects'],
        ['ls skills',      'List skill categories'],
        ['cd <section>',   'Navigate to section'],
        ['git log',        'View experience timeline'],
        ['cat resume.pdf', 'Download resume'],
        ['neofetch',       'System info'],
        ['hire',           '💼 Make me an offer'],
        ['clear',          'Clear terminal'],
      ]},
    ],
    whoami: () => [
      { t: 'output', v: 'Moses Iyanu Samson' },
      { t: 'dim',    v: 'Fullstack Developer · alias: WonderDev' },
      { t: 'blank' },
      { t: 'item',   v: '5 years building exceptional web experiences' },
      { t: 'item',   v: 'Specializing in Svelte, React & creative UI' },
      { t: 'item',   v: 'Open to senior & lead roles' },
      { t: 'blank' },
      { t: 'kv', k: 'Location', v: 'Lagos, Nigeria 🌍' },
      { t: 'kv', k: 'Available', v: 'Immediately' },
      { t: 'kv', k: 'Status', v: '🟢 Open to work' },
    ],
    ls: (args) => {
      if (args === 'projects') return [
        { t: 'header', v: '~/projects' },
        { t: 'table', rows: [
          ['orbit-ui',    '80+ component design system'],
          ['nexus-app',   'Real-time collaboration platform'],
          ['dataflow',    'Interactive data visualization'],
          ['ghostwriter', 'AI writing assistant'],
          ['solstice',    'E-commerce with 3D views'],
        ]},
        { t: 'dim', v: 'Use open <name> for details' },
      ];
      if (args === 'skills') return [
        { t: 'header', v: '~/skills' },
        { t: 'table', rows: [
          ['frontend',  'Svelte · React · Vue · TypeScript'],
          ['animation', 'GSAP · Three.js · Framer · D3'],
          ['backend',   'Node.js · PostgreSQL · Redis'],
          ['tooling',   'Vite · Docker · CI/CD · Vitest'],
          ['design',    'Figma · Motion Design · a11y'],
        ]},
      ];
      return [
        { t: 'header', v: '~/portfolio' },
        { t: 'file', v: 'about/       Background & timeline' },
        { t: 'file', v: 'projects/    Featured work (5 items)' },
        { t: 'file', v: 'skills/      Technical expertise' },
        { t: 'file', v: 'contact/     Get in touch' },
        { t: 'file', v: 'resume.pdf   Downloadable CV' },
      ];
    },
    cd: (args) => {
      const sections = ['about', 'projects', 'skills', 'contact'];
      const s = (args || '').toLowerCase().replace(/^\.\/|\/$/g, '');
      if (sections.includes(s)) {
        setTimeout(() => document.getElementById(s)?.scrollIntoView({ behavior: 'smooth' }), 200);
        return [{ t: 'success', v: `→  Navigating to /${s}` }];
      }
      return [{ t: 'error', v: `cd: no such directory: ${args || '~'}` }];
    },
    'git log': () => [
      { t: 'header', v: 'experience log' },
      { t: 'commit', hash: 'a3f8c2d', msg: 'Lead Frontend Engineer @ TechCorp', date: '2023–now' },
      { t: 'commit', hash: 'iy4nu02', msg: 'Fullstack Developer @ Codebridge Africa', date: '2022–2023' },
      { t: 'commit', hash: 's4ms0n3', msg: 'Frontend → Fullstack @ Nexus Studio', date: '2020–2022' },
      { t: 'commit', hash: 'c9e3b7a', msg: 'BSc Computer Science — Federal University of Technology', date: '2015–2019' },
    ],
    'cat resume.pdf': () => {
      setTimeout(() => {
        const a = document.createElement('a');
        a.href = '/resume.pdf'; a.download = 'moses-wonderdev-resume.pdf'; a.click();
      }, 500);
      return [{ t: 'success', v: '↓  Downloading resume...' }];
    },
    neofetch: () => [
      { t: 'neofetch', data: {
        name: 'Moses Iyanu Samson',
        os: 'WonderOS v2.0.0 (fullstack edition)',
        host: 'MacBook Pro M3',
        shell: 'zsh 5.9 + SvelteKit + Node 22',
        terminal: 'Custom Terminal™',
        editor: 'VS Code + Neovim',
        language: 'TypeScript · Python · SQL',
        packages: '847 npm packages',
        uptime: '5 years, 0 bugs (lies)',
        memory: '16 GB / 16 GB (100% coffee)'
      }}
    ],
    hire: () => [
      { t: 'blank' },
      { t: 'success', v: '🎉  Excellent taste.' },
      { t: 'blank' },
      { t: 'output', v: "Let's build something extraordinary." },
      { t: 'blank' },
      { t: 'kv', k: 'Email',    v: 'moses@wonderdev.io' },
      { t: 'kv', k: 'Calendly', v: 'cal.com/wonderdev' },
      { t: 'kv', k: 'LinkedIn', v: 'linkedin.com/in/wonderdev' },
      { t: 'blank' },
      { t: 'item', v: 'Available for full-time & contract roles' },
    ],
    clear: () => { lines = []; return []; }
  };

  const EGGS = {
    'sudo make me a sandwich': [{ t: 'output', v: 'What? Make it yourself.' }],
    'sudo su': [{ t: 'error', v: 'You are not in the sudoers file. This incident will be reported.' }],
    'rm -rf /': [{ t: 'error', v: 'Nice try 😄' }],
    'hack': [{ t: 'output', v: 'Accessing mainframe...' }, { t: 'output', v: 'Just kidding. Hi there!' }],
    ':wq': [{ t: 'success', v: 'Saved. (You use Vim. Respect.)' }],
    'vim': [{ t: 'output', v: 'Opening Vim...' }, { t: 'dim', v: 'Tip: :q! to exit. Good luck.' }],
    'exit': [{ t: 'output', v: 'There is no escape from this portfolio.' }],
    'pwd': [{ t: 'output', v: '/home/wonderdev/portfolio' }],
    'date': [{ t: 'output', v: new Date().toString() }],
  };

  function run(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    cmdHistory = [cmd, ...cmdHistory.slice(0, 49)];
    histIdx = -1;
    lines = [...lines, { t: 'prompt', v: cmd }];

    // Easter eggs
    if (EGGS[cmd.toLowerCase()]) {
      lines = [...lines, ...EGGS[cmd.toLowerCase()]];
      return;
    }

    // Match commands (longest first)
    const keys = Object.keys(COMMANDS).sort((a,b) => b.length - a.length);
    for (const key of keys) {
      if (cmd.toLowerCase() === key || cmd.toLowerCase().startsWith(key + ' ')) {
        const args = cmd.slice(key.length).trim() || null;
        const result = COMMANDS[key](args);
        if (result?.length) lines = [...lines, ...result];
        return;
      }
    }

    lines = [...lines, { t: 'error', v: `command not found: ${cmd.split(' ')[0]}. Type 'help' for commands.` }];
  }

  function handleKey(e) {
    if (e.key === 'Enter') {
      run(inputVal);
      inputVal = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      histIdx = Math.min(histIdx + 1, cmdHistory.length - 1);
      if (cmdHistory[histIdx] !== undefined) inputVal = cmdHistory[histIdx];
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      histIdx = Math.max(histIdx - 1, -1);
      inputVal = histIdx === -1 ? '' : cmdHistory[histIdx];
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault(); lines = [];
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partial = inputVal.trim().toLowerCase();
      if (!partial) return;
      const all = [...Object.keys(COMMANDS), ...Object.keys(EGGS)];
      const match = all.find(k => k !== partial && k.startsWith(partial));
      if (match) inputVal = match;
    }
  }

  afterUpdate(() => {
    if (outputEl) outputEl.scrollTop = outputEl.scrollHeight;
  });

  onMount(async () => {
    if (booted) return;
    const boot = [
      { t: 'system', v: 'Portfolio OS v2.0.0 ─ booting...' },
      { t: 'system', v: 'Loading modules ................... ✓' },
      { t: 'system', v: 'Mounting filesystem ............... ✓' },
      { t: 'system', v: 'Initializing animations ........... ✓' },
      { t: 'blank' },
      { t: 'header', v: 'Welcome! Type \'help\' to explore.' },
      { t: 'blank' },
    ];
    for (const line of boot) {
      await new Promise(r => setTimeout(r, 100));
      lines = [...lines, line];
    }
    booted = true;
  });
</script>

<!-- svelte-ignore a11y-no-noninteractive-tabindex -->
<!-- svelte-ignore a11y-no-noninteractive-element-interactions -->
<div
  class="terminal"
  class:focused
  role="application"
  aria-label="Interactive terminal. Type help for available commands."
  on:click={() => inputEl?.focus()}
  on:keydown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputEl?.focus(); }}
  tabindex="0"
>
  <!-- Title bar -->
  <div class="titlebar" aria-hidden="true">
    <div class="dots">
      <span style="background:#ff5f57"></span>
      <span style="background:#febc2e"></span>
      <span style="background:#28c840"></span>
    </div>
    <span class="title">wonderdev@portfolio: ~</span>
    <span class="hint">press Tab to autocomplete</span>
  </div>

  <!-- Output area -->
  <div class="output" bind:this={outputEl} role="log" aria-live="polite" aria-label="Terminal output">
    {#each lines as line}
      {#if line.t === 'prompt'}
        <div class="line line-prompt">
          <span class="ps1">❯</span>
          <span class="cmd-text">{line.v}</span>
        </div>
      {:else if line.t === 'blank'}
        <div class="line" style="height:0.5rem"></div>
      {:else if line.t === 'system'}
        <div class="line line-system">{line.v}</div>
      {:else if line.t === 'header'}
        <div class="line line-header">{line.v}</div>
      {:else if line.t === 'output'}
        <div class="line">{line.v}</div>
      {:else if line.t === 'dim'}
        <div class="line line-dim">{line.v}</div>
      {:else if line.t === 'success'}
        <div class="line line-success">{line.v}</div>
      {:else if line.t === 'error'}
        <div class="line line-error">{line.v}</div>
      {:else if line.t === 'item'}
        <div class="line line-item"><span>→</span> {line.v}</div>
      {:else if line.t === 'file'}
        <div class="line line-file">{line.v}</div>
      {:else if line.t === 'kv'}
        <div class="line line-kv">
          <span class="kv-key">{line.k}</span>
          <span class="kv-sep">·</span>
          <span class="kv-val">{line.v}</span>
        </div>
      {:else if line.t === 'table'}
        <div class="table-block">
          {#each line.rows as [k, v]}
            <div class="table-row">
              <span class="table-key">{k}</span>
              <span class="table-val">{v}</span>
            </div>
          {/each}
        </div>
      {:else if line.t === 'commit'}
        <div class="line commit-line">
          <span class="commit-hash">{line.hash}</span>
          <span class="commit-msg">{line.msg}</span>
          <span class="commit-date">{line.date}</span>
        </div>
      {:else if line.t === 'neofetch'}
        <div class="neofetch-block">
          <pre class="ascii-art" aria-hidden="true">{`
  ╔═══════╗
  ║  ┌─┐  ║
  ║  │A│  ║
  ║  └─┘  ║
  ╚═══════╝`}</pre>
          <div class="nf-info">
            <div class="nf-name">{line.data.name}</div>
            <div class="nf-sep">{'─'.repeat(30)}</div>
            {#each Object.entries(line.data).filter(([k]) => k !== 'name') as [k, v]}
              <div class="nf-row">
                <span class="nf-key">{k}</span>
                <span class="nf-sep2">: </span>
                <span class="nf-val">{v}</span>
              </div>
            {/each}
            <div class="nf-colors">
              <span style="background:#ff5f57"></span>
              <span style="background:#febc2e"></span>
              <span style="background:#28c840"></span>
              <span style="background:#00dc82"></span>
              <span style="background:#7c3aed"></span>
              <span style="background:#0ea5e9"></span>
            </div>
          </div>
        </div>
      {/if}
    {/each}

    <!-- Input line -->
    {#if booted}
      <div class="input-line">
        <span class="ps1">❯</span>
        <span class="input-wrapper">
          <span class="input-text" aria-hidden="true">{inputVal}</span>
          <span class="caret" aria-hidden="true"></span>
        </span>
        <input
          bind:this={inputEl}
          bind:value={inputVal}
          on:keydown={handleKey}
          on:focus={() => focused = true}
          on:blur={() => focused = false}
          class="hidden-input"
          type="text"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
          aria-label="Terminal input"
        />
      </div>
    {/if}
  </div>
</div>

<style>
  .terminal {
    background: #0a0a0a;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 12px;
    overflow: hidden;
    font-family: var(--font-mono);
    font-size: 0.8rem;
    box-shadow: 0 32px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05);
    cursor: text;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .terminal.focused {
    border-color: rgba(0,220,130,0.25);
    box-shadow: 0 32px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,220,130,0.1), inset 0 1px 0 rgba(255,255,255,0.05);
  }

  .titlebar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.75rem 1rem;
    background: #111;
    border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .dots { display: flex; gap: 6px; }
  .dots span {
    width: 12px; height: 12px; border-radius: 50%;
    opacity: 0.8;
  }
  .title {
    flex: 1;
    text-align: center;
    color: #555;
    font-size: 0.75rem;
    letter-spacing: 0.05em;
  }
  .hint {
    font-size: 0.65rem;
    color: #333;
    letter-spacing: 0.03em;
  }

  .output {
    padding: 1rem;
    height: 360px;
    overflow-y: auto;
    overflow-x: hidden;
    display: flex;
    flex-direction: column;
    gap: 2px;
    scrollbar-width: thin;
    scrollbar-color: #222 transparent;
  }

  .line {
    color: #c0c0b8;
    line-height: 1.6;
    word-break: break-word;
  }
  .line-prompt { display: flex; gap: 0.625rem; align-items: flex-start; }
  .ps1 { color: #00dc82; flex-shrink: 0; font-size: 0.75rem; padding-top: 0.1em; }
  .cmd-text { color: #f0ede8; }
  .line-system { color: #444; }
  .line-header { color: #00dc82; font-weight: 500; margin-top: 0.25rem; }
  .line-dim { color: #555; }
  .line-success { color: #00dc82; }
  .line-error { color: #ff6b6b; }
  .line-item { display: flex; gap: 0.625rem; }
  .line-item span { color: #00dc82; flex-shrink: 0; }
  .line-file { color: #7dd3fc; padding-left: 1rem; }

  .line-kv { display: flex; gap: 0.75rem; align-items: center; }
  .kv-key { color: #00dc82; min-width: 7rem; }
  .kv-sep { color: #333; }
  .kv-val { color: #c0c0b8; }

  .table-block { margin-block: 0.25rem; }
  .table-row {
    display: grid;
    grid-template-columns: 14ch 1fr;
    gap: 0.5rem;
    padding: 0.15rem 0;
  }
  .table-key { color: #00dc82; }
  .table-val { color: #888; }

  .commit-line {
    display: flex;
    align-items: center;
    gap: 1rem;
    flex-wrap: wrap;
  }
  .commit-hash { color: #f59e0b; font-size: 0.7rem; flex-shrink: 0; }
  .commit-msg { color: #c0c0b8; flex: 1; }
  .commit-date { color: #444; font-size: 0.7rem; flex-shrink: 0; }

  .neofetch-block {
    display: flex;
    gap: 1.5rem;
    padding-block: 0.5rem;
    align-items: flex-start;
    flex-wrap: wrap;
  }
  .ascii-art {
    color: #00dc82;
    font-size: 0.75rem;
    line-height: 1.5;
    font-family: var(--font-mono);
    white-space: pre;
  }
  .nf-info { display: flex; flex-direction: column; gap: 2px; }
  .nf-name { color: #00dc82; font-weight: 700; }
  .nf-sep { color: #333; letter-spacing: -0.02em; margin-block: 2px; }
  .nf-row { display: flex; gap: 0; }
  .nf-key { color: #00dc82; min-width: 9ch; }
  .nf-sep2 { color: #555; }
  .nf-val { color: #888; }
  .nf-colors { display: flex; gap: 4px; margin-top: 0.5rem; }
  .nf-colors span { width: 20px; height: 20px; border-radius: 3px; }

  .input-line {
    display: flex;
    align-items: flex-start;
    gap: 0.625rem;
    position: relative;
    margin-top: 2px;
  }
  .input-wrapper {
    position: relative;
    flex: 1;
    min-height: 1.6em;
  }
  .input-text {
    color: #f0ede8;
    white-space: pre-wrap;
    word-break: break-all;
  }
  .caret {
    display: inline-block;
    width: 0.55em;
    height: 1.1em;
    background: #00dc82;
    vertical-align: text-bottom;
    animation: blink 1.1s step-end infinite;
    opacity: 0.9;
  }
  .hidden-input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
    top: 0; left: 0;
    width: 100%; height: 100%;
  }

  @keyframes blink {
    0%, 100% { opacity: 0.9; }
    50% { opacity: 0; }
  }

  @media (max-width: 600px) {
    .output { height: 280px; }
    .hint { display: none; }
    .commit-date { display: none; }
  }
</style>
