/**
 * Kavirox Design Tokens (Source of Truth)
 * Matches docs/redesign/02-design-system.md & docs/redesign-v2/07-logo-and-preloader.md
 */

export const TOKENS = {
  bg: '#FFFFFF',
  surface: '#F7F8F7',
  surface2: '#EEF1EE',
  line: 'rgba(10, 13, 10, 0.11)',
  text: '#0A0D0A',
  textMuted: '#4E5D4B',
  moss: '#55764C',
  primary: '#0D8A4E',
  primaryInk: '#FFFFFF',
  primaryMid: '#55764C',
  primaryDeep: '#E6F4EC',
  brandGradient: 'linear-gradient(135deg, #0D8A4E 0%, #55764C 100%)',
} as const;

export const ASCII_RAMP = [
  '#FFFFFF',
  '#E6ECE6',
  '#6D8F63',
  '#0D8A4E',
] as const;

export const AURORA_COLORS = {
  color1: TOKENS.moss,
  color2: TOKENS.primary,
} as const;

export const FONT_FAMILIES = {
  display: '"Bricolage Grotesque Variable", system-ui, -apple-system, sans-serif',
  body: '"Geist Variable", system-ui, -apple-system, sans-serif',
  mono: '"Geist Mono Variable", ui-monospace, monospace',
} as const;
