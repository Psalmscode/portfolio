<script>
  import '../app.css';
  import Nav    from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import Cursor from '$lib/components/Cursor.svelte';
  import { theme }  from '$lib/stores/theme.js';
  import { accent } from '$lib/stores/accent.js';
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { fly } from 'svelte/transition';

  onMount(() => {
    document.documentElement.setAttribute('data-theme', $theme);
  });

  $: key = $page.url.pathname;
</script>

<svelte:head>
  <meta name="theme-color" content="#060606"/>
</svelte:head>

<a href="#main-content" class="skip-link">Skip to main content</a>
<Cursor />
<Nav />

<main id="main-content" tabindex="-1">
  {#key key}
    <div
      in:fly={{ y: 24, duration: 380, delay: 60 }}
      out:fly={{ y: -12, duration: 220 }}
    >
      <slot />
    </div>
  {/key}
</main>

<Footer />
