import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { site } from './src/config/site';
import { themeCss } from './src/lib/theme';
import { localBusinessJsonLd } from './src/lib/structured-data';

const lang = site.defaultLanguage;

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** Writes meta tags, Open Graph, theme colours and LocalBusiness data from site.ts into index.html. */
function siteHead(): Plugin {
  return {
    name: 'site-head',
    transformIndexHtml(html) {
      const title = escapeHtml(site.seo.title[lang]);
      const description = escapeHtml(site.seo.description[lang]);
      const ogImage = new URL(site.images.og, site.seo.url).toString();
      const hero = site.images.hero.src;
      const heroPreload =
        site.images.widths.length > 0
          ? `<link rel="preload" as="image" type="image/avif" imagesrcset="${site.images.widths.map((w) => `${hero}-${w}.avif ${w}w`).join(', ')}" imagesizes="100vw" fetchpriority="high" />`
          : '';
      const head = [
        `<title>${title}</title>`,
        heroPreload,
        `<meta name="description" content="${description}" />`,
        `<meta name="theme-color" content="${site.theme.bg}" />`,
        `<link rel="canonical" href="${site.seo.url}/" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:site_name" content="${escapeHtml(site.brand.name)}" />`,
        `<meta property="og:title" content="${title}" />`,
        `<meta property="og:description" content="${description}" />`,
        `<meta property="og:url" content="${site.seo.url}/" />`,
        `<meta property="og:image" content="${ogImage}" />`,
        `<meta property="og:locale" content="${site.locales[lang].replace('-', '_')}" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
        `<style>${themeCss(site.theme)}</style>`,
        `<script type="application/ld+json">${JSON.stringify(localBusinessJsonLd()).replace(/</g, '\\u003c')}</script>`,
      ].join('\n    ');
      return html.replace('<!--site-head-->', head).replace('<html lang="en">', `<html lang="${lang}">`);
    },
  };
}

export default defineConfig({
  plugins: [react(), siteHead()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2020',
  },
});
