// @ts-check
import { defineConfig } from 'astro/config';

// Deployment target, read from the environment so the same code can run
// locally, on a user site, on a custom domain, or under a sub-path.
//   SITE_URL  - the origin, e.g. https://username.github.io
//   BASE_PATH - the sub-path, e.g. /foundry (use / for a root deployment)
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

// https://astro.build/config
export default defineConfig({
  site,
  base,
});
