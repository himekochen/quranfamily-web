import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Legal pages must be served at exactly /privacy.html, /terms.html, /support.html.
// Astro emits privacy.html/index.html; flatten them to privacy.html after the build.
const flattenHtml = {
  name: 'flatten-html-routes',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      for (const n of ['privacy', 'terms', 'support']) {
        const d = path.join(root, `${n}.html`);
        if (fs.existsSync(d) && fs.statSync(d).isDirectory()) {
          const tmp = d + '.tmp';
          fs.renameSync(path.join(d, 'index.html'), tmp);
          fs.rmdirSync(d);
          fs.renameSync(tmp, d);
        }
      }
    },
  },
};

// Preview: https://himekochen.github.io/quranfamily-web/  (SITE_URL + BASE_PATH set by the workflow)
// Production after cutover: SITE_URL=https://quranfamily.app, BASE_PATH=/
const site = process.env.SITE_URL || 'https://himekochen.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    flattenHtml,
  ],
});
