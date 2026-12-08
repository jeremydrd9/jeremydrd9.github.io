import { defineConfig } from 'astro/config';

// Site statique, déployé sur GitHub Pages (domaine dans public/CNAME).
export default defineConfig({
  site: 'https://acne-track.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
