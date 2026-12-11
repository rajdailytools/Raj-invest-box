import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';
import { buildSitemapXml } from './scripts/sitemap-routes.mjs';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/src/assets and syncs the single sitemap.xml
      // into both public/sitemap.xml and dist/sitemap.xml on every production build.
      {
        name: 'copy-assets-and-sync-sitemap',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const publicDir = path.resolve(rootDir, 'public');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
          const xml = buildSitemapXml();
          if (fs.existsSync(publicDir)) {
            fs.writeFileSync(path.resolve(publicDir, 'sitemap.xml'), xml, 'utf-8');
          }
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), xml, 'utf-8');
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
