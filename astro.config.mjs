import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = '/elianb';

function prefixBasePaths(base) {
  return {
    name: 'prefix-base-paths',
    hooks: {
      'astro:config:setup': ({ command, updateConfig }) => {
        if (command === 'dev') {
          updateConfig({ base: '/' });
        }
      },
      'astro:build:done': ({ dir }) => {
        if (!base || base === '/') return;
        const cleanBase = base.replace(/\/$/, '');
        const rootDir = fileURLToPath(dir);
        const walk = (d) => {
          for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
            const full = path.join(d, entry.name);
            if (entry.isDirectory()) walk(full);
            else if (entry.name.endsWith('.html')) {
              let html = fs.readFileSync(full, 'utf8');
              html = html.replace(
                /\b(href|src)="\/(?!\/|elianb\/|elianb")([^"]*)"/g,
                (_, attr, rest) => `${attr}="${cleanBase}/${rest}"`
              );
              fs.writeFileSync(full, html, 'utf8');
            }
          }
        };
        walk(rootDir);
      },
    },
  };
}

export default defineConfig({
  site: 'https://netso8.github.io',
  base: BASE,
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [sitemap(), prefixBasePaths(BASE)],
  vite: {
    plugins: [tailwindcss()],
  },
});
