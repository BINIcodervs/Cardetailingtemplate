import type { SiteTheme } from '../config/site';

/** Converts a 6-digit hex color (#RRGGBB) to space-separated RGB channels for Tailwind opacity utilities. */
export function hexToRgbChannels(hex: string): string {
  const cleaned = hex.replace('#', '').trim();
  if (cleaned.length !== 6) {
    throw new Error(`Expected 6-digit hex color, received "${hex}"`);
  }
  const r = parseInt(cleaned.slice(0, 2), 16);
  const g = parseInt(cleaned.slice(2, 4), 16);
  const b = parseInt(cleaned.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

/** Generates the :root CSS custom property stylesheet consumed by tailwind.config.ts tokens. */
export function themeCss(theme: SiteTheme): string {
  return `:root{--c-bg:${hexToRgbChannels(theme.bg)};--c-surface:${hexToRgbChannels(theme.surface)};--c-hairline:${hexToRgbChannels(theme.hairline)};--c-text:${hexToRgbChannels(theme.text)};--c-muted:${hexToRgbChannels(theme.muted)};--c-accent:${hexToRgbChannels(theme.accent)};--c-on-accent:${hexToRgbChannels(theme.onAccent)};--c-light:${hexToRgbChannels(theme.light)};--c-light-text:${hexToRgbChannels(theme.lightText)};--c-light-muted:${hexToRgbChannels(theme.lightMuted)};--c-light-hairline:${hexToRgbChannels(theme.lightHairline)};--c-accent-on-light:${hexToRgbChannels(theme.accentOnLight)};}`;
}
