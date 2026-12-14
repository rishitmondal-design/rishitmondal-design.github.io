import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: '/Rishit-Mondal-Portfolio/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          // When VITE_SITE_URL is configured (e.g. your assigned Vercel URL),
          // automatically sync canonical URLs in dist/index.html, robots.txt, and sitemap.xml.
          const rawSiteUrl = (process.env.VITE_SITE_URL || '').trim();
          if (rawSiteUrl && /^https?:\/\//i.test(rawSiteUrl)) {
            const normalizedOrigin = rawSiteUrl.replace(/\/+$/, '');
            const defaultOrigin = 'https://rishitmondal-design.github.io';
            for (const relPath of ['index.html', 'robots.txt', 'sitemap.xml']) {
              const target = path.resolve(distDir, relPath);
              if (fs.existsSync(target)) {
                const updated = fs
                  .readFileSync(target, 'utf8')
                  .split(defaultOrigin)
                  .join(normalizedOrigin);
                fs.writeFileSync(target, updated, 'utf8');
              }
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
