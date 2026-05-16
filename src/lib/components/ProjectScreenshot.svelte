<script>
  export let id = '';
  export const gradient = ''; // kept for API compat
</script>

{#if id === 'wonder-ui'}
<!-- Component library UI — grid of card components -->
<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" aria-label="WonderUI component library screenshot">
  <defs>
    <linearGradient id="g-wui" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00dc82" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#00a862" stop-opacity="0.05"/>
    </linearGradient>
  </defs>
  <rect width="400" height="220" fill="url(#g-wui)"/>
  <!-- Grid dots -->
  {#each Array(10) as _, col}
    {#each Array(6) as _, row}
      <circle cx={20 + col*40} cy={20 + row*36} r="1.5" fill="#00dc82" opacity="0.2"/>
    {/each}
  {/each}
  <!-- Button components -->
  <rect x="24" y="24" width="80" height="28" rx="6" fill="#00dc82" opacity="0.9"/>
  <rect x="24" y="24" width="80" height="28" rx="6" fill="none" stroke="#00dc82" stroke-opacity="0.3" stroke-width="0.5"/>
  <text x="64" y="42" text-anchor="middle" font-family="monospace" font-size="9" fill="#050f08" font-weight="700">Primary</text>
  <rect x="116" y="24" width="80" height="28" rx="6" fill="none" stroke="#00dc82" stroke-width="1.5" stroke-opacity="0.8"/>
  <text x="156" y="42" text-anchor="middle" font-family="monospace" font-size="9" fill="#00dc82">Outline</text>
  <rect x="208" y="24" width="80" height="28" rx="6" fill="rgba(0,220,130,0.1)"/>
  <text x="248" y="42" text-anchor="middle" font-family="monospace" font-size="9" fill="#00dc82">Ghost</text>
  <!-- Input -->
  <rect x="24" y="68" width="200" height="28" rx="6" fill="rgba(0,0,0,0.3)" stroke="#00dc82" stroke-opacity="0.3" stroke-width="1"/>
  <text x="38" y="86" font-family="monospace" font-size="8" fill="#ffffff" opacity="0.4">Search components...</text>
  <!-- Badge row -->
  <rect x="24" y="112" width="48" height="18" rx="9" fill="rgba(0,220,130,0.15)" stroke="#00dc82" stroke-opacity="0.4" stroke-width="0.8"/>
  <text x="48" y="125" text-anchor="middle" font-family="monospace" font-size="7" fill="#00dc82">Badge</text>
  <rect x="80" y="112" width="52" height="18" rx="9" fill="rgba(168,85,247,0.15)" stroke="#a855f7" stroke-opacity="0.4" stroke-width="0.8"/>
  <text x="106" y="125" text-anchor="middle" font-family="monospace" font-size="7" fill="#a855f7">Warning</text>
  <rect x="140" y="112" width="44" height="18" rx="9" fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-opacity="0.4" stroke-width="0.8"/>
  <text x="162" y="125" text-anchor="middle" font-family="monospace" font-size="7" fill="#ef4444">Error</text>
  <!-- Card component -->
  <rect x="24" y="146" width="160" height="58" rx="8" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>
  <rect x="36" y="158" width="24" height="24" rx="4" fill="rgba(0,220,130,0.2)"/>
  <rect x="68" y="162" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.25)"/>
  <rect x="68" y="173" width="40" height="4" rx="2" fill="rgba(255,255,255,0.1)"/>
  <!-- Stat -->
  <text x="320" y="50" text-anchor="middle" font-family="monospace" font-size="22" fill="#00dc82" font-weight="700" opacity="0.9">70+</text>
  <text x="320" y="64" text-anchor="middle" font-family="monospace" font-size="8" fill="#00dc82" opacity="0.5">COMPONENTS</text>
  <text x="320" y="100" text-anchor="middle" font-family="monospace" font-size="18" fill="#00dc82" font-weight="700" opacity="0.7">0 deps</text>
  <text x="320" y="114" text-anchor="middle" font-family="monospace" font-size="8" fill="#00dc82" opacity="0.4">ZERO DEPS</text>
</svg>

{:else if id === 'pulse-crm'}
<!-- CRM Dashboard — pipeline kanban + chart -->
<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" aria-label="Pulse CRM dashboard screenshot">
  <defs>
    <linearGradient id="g-crm" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#a855f7" stop-opacity="0.05"/>
    </linearGradient>
  </defs>
  <rect width="400" height="220" fill="url(#g-crm)"/>
  <!-- Nav bar -->
  <rect width="400" height="32" fill="rgba(0,0,0,0.3)"/>
  <circle cx="16" cy="16" r="6" fill="rgba(124,58,237,0.6)"/>
  <rect x="30" y="12" width="50" height="8" rx="4" fill="rgba(255,255,255,0.15)"/>
  <rect x="90" y="12" width="40" height="8" rx="4" fill="rgba(255,255,255,0.08)"/>
  <!-- Live dot -->
  <circle cx="380" cy="16" r="4" fill="#00dc82"><animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite"/></circle>
  <!-- Pipeline columns -->
  {#each ['Lead','Qualify','Propose','Close'] as stage, i}
    <rect x={24 + i*90} y="44" width="76" height="14" rx="4" fill="rgba(124,58,237,{0.15 + i*0.08})"/>
    <text x={62 + i*90} y="54" text-anchor="middle" font-family="monospace" font-size="7" fill="rgba(255,255,255,0.6)">{stage}</text>
    {#each Array(3 - Math.floor(i/2)) as _, j}
      <rect x={26 + i*90} y={64 + j*28} width="72" height="22" rx="5" fill="rgba(255,255,255,0.05)" stroke="rgba(124,58,237,0.3)" stroke-width="1"/>
      <rect x={30 + i*90} y={68 + j*28} width="32" height="4" rx="2" fill="rgba(255,255,255,0.2)"/>
      <rect x={30 + i*90} y={75 + j*28} width="22" height="3" rx="1.5" fill="rgba(255,255,255,0.1)"/>
    {/each}
  {/each}
  <!-- Mini bar chart bottom -->
  {#each [40,65,45,80,55,90,70] as h, i}
    <rect x={24 + i*18} y={220 - h*0.4} width="12" height={h*0.4} rx="3" fill="rgba(168,85,247,{0.4 + i*0.08})"/>
  {/each}
  <!-- Users online -->
  {#each Array(3) as _, i}
    <circle cx={360 + i*10} cy="80" r="6" fill="rgba(124,58,237,{0.6+i*0.15})" stroke="rgba(0,0,0,0.5)" stroke-width="1.5"/>
  {/each}
  <text x="370" y="96" text-anchor="middle" font-family="monospace" font-size="7" fill="rgba(168,85,247,0.7)">3 online</text>
</svg>

{:else if id === 'chartly'}
<!-- Data viz builder — animated chart -->
<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" aria-label="Chartly data visualization screenshot">
  <defs>
    <linearGradient id="g-chart" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.05"/>
    </linearGradient>
    <linearGradient id="g-chart2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0ea5e9" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#06b6d4" stop-opacity="0.03"/>
    </linearGradient>
  </defs>
  <rect width="400" height="220" fill="url(#g-chart2)"/>
  <!-- Toolbar -->
  <rect width="400" height="36" fill="rgba(0,0,0,0.25)"/>
  <rect x="12" y="10" width="60" height="16" rx="4" fill="rgba(14,165,233,0.2)" stroke="rgba(14,165,233,0.4)" stroke-width="1"/>
  <text x="42" y="21" text-anchor="middle" font-family="monospace" font-size="7" fill="#0ea5e9">↑ Upload CSV</text>
  <rect x="80" y="10" width="44" height="16" rx="4" fill="rgba(255,255,255,0.06)"/>
  <text x="102" y="21" text-anchor="middle" font-family="monospace" font-size="7" fill="rgba(255,255,255,0.4)">Line ▾</text>
  <!-- Grid lines -->
  {#each [0,1,2,3,4] as i}
    <line x1="50" y1={48 + i*32} x2="370" y2={48 + i*32} stroke="rgba(255,255,255,0.05)" stroke-width="1"/>
    <text x="44" y={52 + i*32} text-anchor="end" font-family="monospace" font-size="6" fill="rgba(255,255,255,0.25)">{200-i*50}</text>
  {/each}
  <!-- Area fill -->
  <path d="M50,176 L96,128 L142,144 L188,80 L234,96 L280,48 L326,64 L370,112 L370,176 Z" fill="url(#g-chart)"/>
  <!-- Line chart -->
  <polyline points="50,176 96,128 142,144 188,80 234,96 280,48 326,64 370,112" fill="none" stroke="#0ea5e9" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Data points -->
  {#each [[50,176],[96,128],[142,144],[188,80],[234,96],[280,48],[326,64],[370,112]] as [cx,cy]}
    <circle {cx} {cy} r="4" fill="#0ea5e9"/>
    <circle {cx} {cy} r="7" fill="#0ea5e9" opacity="0.15"/>
  {/each}
  <!-- Tooltip -->
  <rect x="260" y="28" width="72" height="34" rx="5" fill="rgba(0,0,0,0.7)" stroke="rgba(14,165,233,0.4)" stroke-width="1"/>
  <text x="296" y="42" text-anchor="middle" font-family="monospace" font-size="7" fill="rgba(255,255,255,0.5)">Week 6</text>
  <text x="296" y="54" text-anchor="middle" font-family="monospace" font-size="9" fill="#0ea5e9" font-weight="700">$48,200</text>
  <!-- Legend -->
  <circle cx="58" cy="210" r="3" fill="#0ea5e9"/>
  <text x="66" y="213" font-family="monospace" font-size="7" fill="rgba(255,255,255,0.4)">Revenue 2024</text>
</svg>

{:else if id === 'inkflow'}
<!-- AI writing studio — editor UI -->
<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" aria-label="InkFlow AI writing studio screenshot">
  <defs>
    <linearGradient id="g-ink" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.1"/>
      <stop offset="100%" stop-color="#ef4444" stop-opacity="0.05"/>
    </linearGradient>
  </defs>
  <rect width="400" height="220" fill="url(#g-ink)"/>
  <!-- Sidebar -->
  <rect width="90" height="220" fill="rgba(0,0,0,0.2)"/>
  <rect x="10" y="16" width="70" height="10" rx="5" fill="rgba(255,255,255,0.12)"/>
  {#each [0,1,2,3,4] as i}
    <rect x="10" y={40+i*28} width={40+Math.sin(i)*20} height="8" rx="4" fill="rgba(255,255,255,{i===1 ? 0.2 : 0.06})"/>
    <rect x="10" y={50+i*28} width="28" height="5" rx="2.5" fill="rgba(255,255,255,{i===1 ? 0.12 : 0.04})"/>
  {/each}
  <!-- Editor area -->
  <rect x="100" y="16" width="290" height="188" rx="6" fill="rgba(0,0,0,0.15)"/>
  <!-- Title line -->
  <rect x="114" y="28" width="180" height="12" rx="6" fill="rgba(255,255,255,0.2)"/>
  <!-- Body text lines -->
  {#each [0,1,2,3,4,5,6] as i}
    <rect x="114" y={52+i*16} width={200 - i*8 + (i%3)*20} height="6" rx="3" fill="rgba(255,255,255,{0.08 + (i===3 ? 0.04 : 0)})"/>
  {/each}
  <!-- AI suggestion highlight -->
  <rect x="114" y="116" width="148" height="6" rx="3" fill="rgba(245,158,11,0.15)" stroke="rgba(245,158,11,0.4)" stroke-width="0.5"/>
  <!-- Cursor blink -->
  <rect x="270" y="116" width="2" height="6" fill="#f59e0b" opacity="0.9">
    <animate attributeName="opacity" values="0.9;0;0.9" dur="1.2s" repeatCount="indefinite"/>
  </rect>
  <!-- AI suggestion bubble -->
  <rect x="200" y="130" width="172" height="40" rx="6" fill="rgba(0,0,0,0.5)" stroke="rgba(245,158,11,0.3)" stroke-width="1"/>
  <text x="210" y="144" font-family="monospace" font-size="6.5" fill="rgba(245,158,11,0.7)">✦ AI suggests:</text>
  <rect x="210" y="149" width="100" height="5" rx="2.5" fill="rgba(245,158,11,0.2)"/>
  <rect x="210" y="157" width="75" height="5" rx="2.5" fill="rgba(245,158,11,0.15)"/>
  <!-- Word count -->
  <text x="370" y="210" text-anchor="end" font-family="monospace" font-size="7" fill="rgba(255,255,255,0.2)">847 words</text>
</svg>

{:else if id === 'novu-store'}
<!-- E-commerce 3D product store -->
<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg" aria-label="Novu Store e-commerce screenshot">
  <defs>
    <linearGradient id="g-store" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ff6b35" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#f43f5e" stop-opacity="0.05"/>
    </linearGradient>
    <radialGradient id="g-prod" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#ff6b35" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#f43f5e" stop-opacity="0.05"/>
    </radialGradient>
  </defs>
  <rect width="400" height="220" fill="url(#g-store)"/>
  <!-- Header -->
  <rect width="400" height="28" fill="rgba(0,0,0,0.2)"/>
  <text x="20" y="18" font-family="monospace" font-size="9" fill="rgba(255,107,53,0.8)" font-weight="700">NOVU</text>
  <rect x="200" y="8" width="80" height="12" rx="6" fill="rgba(255,255,255,0.06)"/>
  <rect x="370" y="8" width="20" height="12" rx="4" fill="rgba(255,107,53,0.2)"/>
  <!-- Product hero -->
  <ellipse cx="200" cy="120" rx="80" ry="80" fill="url(#g-prod)"/>
  <!-- 3D bag wireframe -->
  <rect x="150" y="60" width="100" height="110" rx="14" fill="rgba(0,0,0,0.25)" stroke="rgba(255,107,53,0.5)" stroke-width="1.5"/>
  <rect x="165" y="60" width="70" height="12" rx="6" fill="rgba(255,107,53,0.2)" stroke="rgba(255,107,53,0.4)" stroke-width="1"/>
  <line x1="175" y1="60" x2="165" y2="45" stroke="rgba(255,107,53,0.5)" stroke-width="1.5"/>
  <line x1="225" y1="60" x2="235" y2="45" stroke="rgba(255,107,53,0.5)" stroke-width="1.5"/>
  <path d="M165,45 Q200,38 235,45" fill="none" stroke="rgba(255,107,53,0.5)" stroke-width="1.5"/>
  <!-- Brand mark -->
  <circle cx="200" cy="120" r="18" fill="rgba(255,107,53,0.15)" stroke="rgba(255,107,53,0.4)" stroke-width="1"/>
  <text x="200" y="124" text-anchor="middle" font-family="monospace" font-size="8" fill="rgba(255,107,53,0.8)" font-weight="700">N</text>
  <!-- Price + CTA -->
  <rect x="24" y="100" width="100" height="52" rx="8" fill="rgba(0,0,0,0.35)"/>
  <text x="74" y="118" text-anchor="middle" font-family="monospace" font-size="7" fill="rgba(255,255,255,0.4)">Crossbody Bag</text>
  <text x="74" y="134" text-anchor="middle" font-family="monospace" font-size="14" fill="#ff6b35" font-weight="700">₦85,000</text>
  <rect x="30" y="140" width="88" height="18" rx="5" fill="#ff6b35"/>
  <text x="74" y="152" text-anchor="middle" font-family="monospace" font-size="7" fill="#fff" font-weight="700">Add to Cart</text>
  <!-- AR badge -->
  <rect x="296" y="100" width="72" height="24" rx="6" fill="rgba(255,107,53,0.15)" stroke="rgba(255,107,53,0.4)" stroke-width="1"/>
  <text x="332" y="115" text-anchor="middle" font-family="monospace" font-size="7" fill="#ff6b35">✦ Try in AR</text>
  <!-- Conversion badge -->
  <rect x="296" y="134" width="72" height="22" rx="6" fill="rgba(0,220,130,0.12)" stroke="rgba(0,220,130,0.3)" stroke-width="1"/>
  <text x="332" y="148" text-anchor="middle" font-family="monospace" font-size="7" fill="#00dc82">↑ 3× CVR</text>
</svg>

{/if}

<style>
  svg {
    width: 100%;
    height: 100%;
    display: block;
  }
</style>
