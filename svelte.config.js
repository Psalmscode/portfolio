import adapter from '@sveltejs/adapter-vercel';

/** @type {import('@sveltejs/kit').Config} */
export default {
  kit: {
    adapter: adapter({
      runtime: 'nodejs20.x'
    }),
    alias: { $lib: './src/lib' },
    prerender: {
      handleHttpError: ({ path, message }) => {
        if (path === '/resume.pdf') return;
        throw new Error(message);
      }
    }
  }
};
