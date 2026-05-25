import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// v1 styling is implemented with a cohesive global CSS design system
// (see src/styles/global.css) rather than Tailwind, per the Phase 3 prompt's
// allowance to use direct CSS when it is simpler for this pass.
export default defineConfig({
  site: 'https://www.stormvp.com',
  integrations: [sitemap()],
});
