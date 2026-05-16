<script>
  import { person } from '$lib/data/portfolio.js';
  import { reveal }  from '$lib/actions.js';

  // Replace YOUR_FORM_ID with your Formspree form ID
  const FORMSPREE = 'https://formspree.io/f/YOUR_FORM_ID';

  let form    = { name:'', email:'', subject:'', message:'' };
  let errors  = {};
  let status  = 'idle';

  function validate() {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                              e.email   = 'Invalid email address';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  }

  function sanitize(str) {
    const m = { '&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;' };
    return String(str).replace(/[&<>"']/g, c => m[c]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    errors = validate();
    if (Object.keys(errors).length) return;
    status = 'sending';
    try {
      const res = await fetch(FORMSPREE, {
        method:'POST',
        headers:{ 'Content-Type':'application/json', Accept:'application/json' },
        body: JSON.stringify({
          name:    sanitize(form.name),
          email:   sanitize(form.email),
          subject: sanitize(form.subject || 'Portfolio contact'),
          message: sanitize(form.message),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      status = 'sent';
      form = { name:'', email:'', subject:'', message:'' };
    } catch {
      const sub  = encodeURIComponent(form.subject || 'Portfolio inquiry');
      const body = encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`);
      window.location.href = `mailto:${person.email}?subject=${sub}&body=${body}`;
    }
  }

  function reset() { status = 'idle'; errors = {}; }

  import { onMount } from 'svelte';
  import { browser } from '$app/environment';

  onMount(() => {
    if (!browser) return;
    // Load Cal.com embed script
    const script = document.createElement('script');
    script.src = 'https://app.cal.com/embed/embed.js';
    script.async = true;
    script.onload = () => {
      if (window.Cal) {
        window.Cal('init', 'wonderdev', { origin: 'https://cal.com' });
      }
    };
    document.head.appendChild(script);
  });
</script>

<svelte:head>
  <title>Contact — WonderDev</title>
  <meta name="description" content="Get in touch with Moses Iyanu Samson (WonderDev) — available for frontend roles, contracts, and collaborations." />
  <!-- Cal.com embed script -->
  <script type="text/javascript">
    (function(C,A,L){let p=function(a,ar){a.q.push(ar);};let d=C.document;C.Cal=C.Cal||function(){let cal=C.Cal;let ar=arguments;if(!cal.loaded){cal.ns={};cal.q=cal.q||[];d.head.appendChild(d.createElement("script")).src=A;cal.loaded=true;}if(ar[0]===L){const api=function(){p(api,arguments);};const namespace=ar[1];api.q=api.q||[];typeof namespace==="string"&&(cal.ns[namespace]=api)&&p(api,ar);p(cal,ar);return;}p(cal,ar);};"object"!==typeof C.Cal.q&&(C.Cal.q=[]);
    })(window,"https://app.cal.com/embed/embed.js","init");
    Cal("init", "wonderdev", {origin:"https://cal.com"});
    Cal.ns.wonderdev("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
  </script>
</svelte:head>

<section id="contact" style="padding-top: var(--nav-height)">
  <div class="container">
    <p class="section-label reveal" use:reveal>// get in touch</p>
    <h1 class="section-heading reveal" use:reveal={{ delay:100 }}>
      Let's build<br/>
      <span class="outline">something.</span>
    </h1>

    <div class="contact-inner">

      <!-- LEFT: info -->
      <div class="contact-info reveal" use:reveal={{ delay:150 }}>
        <p class="pitch">
          Have a project in mind, want to collaborate, or just want to talk
          frontend? My inbox is always open — I reply within 24 hours.
        </p>

        <div class="contact-details">
          <a href="mailto:{person.email}" class="citem" aria-label="Send email">
            <span class="cicon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </span>
            <div>
              <span class="clabel mono">Email</span>
              <span class="cval">{person.email}</span>
            </div>
          </a>
          <div class="citem">
            <span class="cicon" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            </span>
            <div>
              <span class="clabel mono">Location</span>
              <span class="cval">{person.location}</span>
            </div>
          </div>
          <div class="citem">
            <span class="cicon" aria-hidden="true"><span class="pdot"></span></span>
            <div>
              <span class="clabel mono">Status</span>
              <span class="cval accent">Open to opportunities</span>
            </div>
          </div>
        </div>

        <!-- Socials -->
        <nav class="csocials" aria-label="Social media links">
          {#each person.socials as s}
            <a href={s.url} target="_blank" rel="noopener noreferrer"
               class="social-pill" aria-label="{s.label} profile">{s.label} ↗</a>
          {/each}
        </nav>

        <!-- Scheduling -->
        <div class="schedule-card reveal" use:reveal={{ delay:300 }}>
          <h2 class="schedule-title mono">// schedule a call</h2>
          <p class="schedule-desc">Prefer talking? Book a 30-min intro call directly on my calendar.</p>
          <button
            class="btn btn-primary schedule-btn"
            data-cal-namespace="wonderdev"
            data-cal-link="wonderdev/30min"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Book a call — Cal.com
          </button>
          <p class="schedule-note mono">
            Or replace <code>wonderdev/30min</code> in the code with your real Cal.com link
          </p>
        </div>

        <!-- Availability -->
        <div class="avail-card">
          <div class="avail-header">
            <span class="avail-dot" aria-hidden="true"></span>
            <span class="mono">Available for</span>
          </div>
          <ul class="avail-list">
            {#each ['Full-time roles','Contract / freelance','Open-source collabs','Speaking & mentorship'] as item}
              <li><span class="accent" aria-hidden="true">→</span> {item}</li>
            {/each}
          </ul>
        </div>
      </div>

      <!-- RIGHT: form -->
      <div class="form-panel reveal" use:reveal={{ delay:250 }}>
        {#if status === 'sent'}
          <div class="msg-state" role="status" aria-live="polite">
            <div class="state-icon success-icon" aria-hidden="true">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h2>Message received!</h2>
            <p>I'll get back to you within 24 hours. Talk soon.</p>
            <button class="btn btn-outline" on:click={reset} style="margin-top:1.25rem">Send another</button>
          </div>
        {:else}
          <form on:submit={handleSubmit} novalidate aria-label="Contact form">
            <div class="form-row">
              <div class="field" class:has-error={errors.name}>
                <label for="cf-name" class="mono">Name <span class="req" aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
                <input id="cf-name" type="text" bind:value={form.name}
                  on:blur={() => { if(form.name){delete errors.name;errors=errors;} }}
                  placeholder="Moses Samson" autocomplete="name"
                  aria-required="true" aria-invalid={!!errors.name}
                  aria-describedby={errors.name?'err-name':undefined}/>
                {#if errors.name}<span id="err-name" class="ferr" role="alert">{errors.name}</span>{/if}
              </div>
              <div class="field" class:has-error={errors.email}>
                <label for="cf-email" class="mono">Email <span class="req" aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
                <input id="cf-email" type="email" bind:value={form.email}
                  placeholder="you@company.com" autocomplete="email"
                  aria-required="true" aria-invalid={!!errors.email}
                  aria-describedby={errors.email?'err-email':undefined}/>
                {#if errors.email}<span id="err-email" class="ferr" role="alert">{errors.email}</span>{/if}
              </div>
            </div>
            <div class="field">
              <label for="cf-subject" class="mono">Subject</label>
              <input id="cf-subject" type="text" bind:value={form.subject} placeholder="Let's collaborate"/>
            </div>
            <div class="field" class:has-error={errors.message}>
              <label for="cf-message" class="mono">Message <span class="req" aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
              <textarea id="cf-message" bind:value={form.message} rows="5"
                placeholder="Tell me about your project..."
                aria-required="true" aria-invalid={!!errors.message}
                aria-describedby={errors.message?'err-msg':undefined}></textarea>
              {#if errors.message}<span id="err-msg" class="ferr" role="alert">{errors.message}</span>{/if}
            </div>
            <button type="submit" class="btn btn-primary submit-btn"
              disabled={status==='sending'} aria-busy={status==='sending'}>
              {#if status==='sending'}
                <span class="spinner" aria-hidden="true"></span> Sending…
              {:else}
                Send message
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              {/if}
            </button>
            <p class="form-note mono">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Sent via Formspree — data never stored.
            </p>
          </form>
        {/if}
      </div>
    </div>
  </div>
</section>

<style>
section { background:var(--bg-2); }
.section-heading { font-size:clamp(2.25rem,4.5vw,3.5rem); letter-spacing:-.02em; line-height:1.05; margin-bottom:3rem; }
.outline { color:transparent; -webkit-text-stroke:1.5px var(--text-3); }

.contact-inner { display:grid; grid-template-columns:1fr 1.2fr; gap:5rem; align-items:start; }

.pitch { font-size:.9375rem; color:var(--text-2); line-height:1.78; margin-bottom:2rem; }
.contact-details { display:flex; flex-direction:column; gap:1.25rem; margin-bottom:2rem; }
.citem { display:flex; align-items:flex-start; gap:1rem; color:inherit; text-decoration:none; transition:color .2s; }
a.citem:hover { color:var(--accent); }
.cicon { width:36px;height:36px;flex-shrink:0;display:flex;align-items:center;justify-content:center; background:var(--surface);border:1px solid var(--border);border-radius:8px;color:var(--accent); }
.pdot { width:10px;height:10px;background:var(--accent);border-radius:50%;display:block; box-shadow:0 0 0 3px var(--accent-dim);animation:pdot 2.2s ease-in-out infinite; }
@keyframes pdot{0%,100%{box-shadow:0 0 0 3px var(--accent-dim)}50%{box-shadow:0 0 0 7px transparent}}
.clabel { display:block;font-size:.65rem;letter-spacing:.12em;text-transform:uppercase;color:var(--text-3);margin-bottom:.1rem; }
.cval   { display:block;font-size:.9rem;color:var(--text); }

.csocials { display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:1.75rem; }
.social-pill { display:flex;align-items:center;gap:.3rem;padding:.35rem .8rem;background:var(--surface); border:1px solid var(--border);border-radius:100px;font-family:var(--font-mono);font-size:.7rem;color:var(--text-2);transition:all .2s;text-decoration:none; }
.social-pill:hover { border-color:var(--accent);color:var(--accent);background:var(--accent-dim); }

/* Scheduling card */
.schedule-card { background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:1.5rem;margin-bottom:1.5rem; }
.schedule-title { font-size:.7rem;letter-spacing:.1em;color:var(--accent);margin-bottom:.625rem; }
.schedule-desc { font-size:.875rem;color:var(--text-2);line-height:1.65;margin-bottom:1rem; }
.schedule-btn { width:100%;justify-content:center; }
.schedule-note { font-size:.62rem;color:var(--text-3);margin-top:.75rem;line-height:1.5; }
.schedule-note code { background:var(--bg-2);padding:.1rem .3rem;border-radius:3px;color:var(--accent); }

.avail-card { background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:1.25rem; }
.avail-header { display:flex;align-items:center;gap:.6rem;margin-bottom:.875rem; }
.avail-dot { width:8px;height:8px;background:var(--accent);border-radius:50%;box-shadow:0 0 0 3px var(--accent-dim);animation:pdot 2.2s ease-in-out infinite; }
.avail-list { list-style:none;padding:0;display:flex;flex-direction:column;gap:.5rem; }
.avail-list li { font-size:.8rem;color:var(--text-2);display:flex;gap:.625rem;align-items:center; }

.form-panel { background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-lg);padding:2rem; }
form { display:flex;flex-direction:column;gap:1.25rem; }
.form-row { display:grid;grid-template-columns:1fr 1fr;gap:1.25rem; }
.field { display:flex;flex-direction:column;gap:.5rem; }
label { font-size:.7rem;letter-spacing:.08em;text-transform:uppercase;color:var(--text-2); }
.req { color:var(--accent); }
.sr-only { position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap; }
input,textarea { background:var(--bg-2);border:1px solid var(--border);border-radius:var(--radius);padding:.75rem 1rem; font-family:var(--font-display);font-size:.9rem;color:var(--text);transition:border-color .2s,box-shadow .2s;resize:vertical;width:100%; }
input::placeholder,textarea::placeholder { color:var(--text-3); }
input:focus,textarea:focus { outline:none;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-dim); }
.has-error input,.has-error textarea { border-color:#ef4444;box-shadow:0 0 0 3px rgba(239,68,68,.1); }
.ferr { font-family:var(--font-mono);font-size:.68rem;color:#ef4444; }
.submit-btn { width:100%;justify-content:center;padding:.875rem 1.5rem;font-size:.875rem; }
.submit-btn:disabled { opacity:.6;cursor:not-allowed;transform:none !important;box-shadow:none !important; }
.spinner { width:13px;height:13px;border:2px solid rgba(0,0,0,.2);border-top-color:#000;border-radius:50%;animation:spin .7s linear infinite;flex-shrink:0; }
@keyframes spin { to{transform:rotate(360deg);} }
.form-note { font-size:.65rem;color:var(--text-3);display:flex;align-items:center;gap:.4rem;justify-content:center;margin-top:-.25rem; }
.msg-state { display:flex;flex-direction:column;align-items:center;text-align:center;padding:3rem 1.5rem;gap:.75rem; }
.state-icon { width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-bottom:.5rem; }
.success-icon { background:var(--accent-dim);border:1px solid var(--accent); }
.msg-state h2 { font-size:1.4rem; }
.msg-state p { color:var(--text-2);font-size:.9rem;line-height:1.65; }

@media(max-width:860px) {
  .contact-inner { grid-template-columns:1fr;gap:3rem; }
  .form-row { grid-template-columns:1fr; }
}
</style>
