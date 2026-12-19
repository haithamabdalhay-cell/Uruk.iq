import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function resolvePublicSiteUrl(): string {
  const custom = (process.env.VITE_SITE_URL || process.env.SITE_URL || '').trim();
  if (custom && /^https?:\/\//i.test(custom)) {
    return custom.endsWith('/') ? custom : `${custom}/`;
  }
  const ghRepo = (process.env.GITHUB_REPOSITORY || '').trim();
  if (ghRepo && ghRepo.includes('/')) {
    const [owner, repo] = ghRepo.split('/');
    if (owner && repo) {
      if (repo.toLowerCase() === `${owner.toLowerCase()}.github.io`) {
        return `https://${owner}.github.io/`;
      }
      return `https://${owner}.github.io/${repo}/`;
    }
  }
  const appUrl = (process.env.APP_URL || '').trim();
  if (
    appUrl &&
    /^https?:\/\//i.test(appUrl) &&
    !appUrl.includes('MY_APP_URL') &&
    !appUrl.includes('ais-dev-') &&
    !appUrl.includes('ais-pre-')
  ) {
    return appUrl.endsWith('/') ? appUrl : `${appUrl}/`;
  }
  return '';
}

export default defineConfig(() => {
  const publicSiteUrl = resolvePublicSiteUrl();

  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-public-og-urls',
        transformIndexHtml(html: string): string {
          if (!publicSiteUrl) {
            return html;
          }
          return html
            .replaceAll('content="./og-image.jpg"', `content="${publicSiteUrl}og-image.jpg"`)
            .replaceAll('href="./og-image.jpg"', `href="${publicSiteUrl}og-image.jpg"`)
            .replaceAll('"./og-image.jpg"', `"${publicSiteUrl}og-image.jpg"`)
            .replaceAll('"./icon.jpg"', `"${publicSiteUrl}icon.jpg"`)
            .replaceAll('content="./"', `content="${publicSiteUrl}"`)
            .replaceAll('"./"', `"${publicSiteUrl}"`);
        },
      },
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
