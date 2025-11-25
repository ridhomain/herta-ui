/**
 * Herta Design Tokens
 *
 * Design Philosophy:
 * - Modern, clean, and professional aesthetic.
 * - Vibrant purple as the primary brand color, inspired by Herta.
 * - A touch of "space" through a deep blue secondary color.
 * - Gold accents for highlights and important actions.
 * - High-contrast neutrals for readability.
 */

export const HertaColorTokens = {
  // Primary Colors - Vibrant Purple
  primary: {
    50: '#f9f5ff',
    100: '#f4eaff',
    200: '#e9d5ff',
    300: '#d8b4fe',
    400: '#c084fc',
    500: '#a855f7', // Main Herta purple
    600: '#9333ea', // Primary brand color
    700: '#7e22ce',
    800: '#6b21a8',
    900: '#581c87',
  },

  // Secondary Colors - Deep Space Blue
  secondary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7', // Space station blue
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },

  // Accent - Genius Gold
  accent: {
    50: '#fefce8',
    100: '#fef9c3',
    200: '#fef08a',
    300: '#fde047',
    400: '#facc15',
    500: '#eab308', // Genius gold
    600: '#ca8a04',
    700: '#a16207',
    800: '#854d0e',
    900: '#713f12',
  },

  // Neutrals - High Contrast & Clean
  neutral: {
    50: '#f8fafc', // Almost white
    100: '#f1f5f9', // Light gray for backgrounds
    200: '#e2e8f0', // Borders
    300: '#cbd5e1', // UI elements
    400: '#94a3b8', // Medium gray for text
    500: '#64748b',
    600: '#475569',
    700: '#334155', // Dark text
    800: '#1e293b', // Very dark text/backgrounds
    900: '#0f172a', // Near black
  },

  // Semantic Colors
  success: '#22c55e', // Green
  warning: '#f97316', // Orange
  error: '#ef4444', // Red
  info: '#3b82f6', // Blue

  // Special - Puppet System States
  puppet: {
    active: '#9333ea', // Purple
    autonomous: '#0284c7', // Blue
    offline: '#64748b', // Gray
    vip: '#eab308', // Gold
  },
};

export const HertaSpacingTokens = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '40px',
  '3xl': '48px',
  '4xl': '64px',
};

export const HertaTypographyTokens = {
  fontFamily: {
    base: "'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif",
    mono: "'Geist Mono', 'JetBrains Mono', 'Courier New', monospace",
  },
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
    '5xl': '48px',
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
};

export const HertaBorderTokens = {
  radius: {
    none: '0px',
    sm: '4px',
    md: '8px',
    lg: '12px',
    full: '9999px',
  },
  width: {
    thin: '1px',
    normal: '2px',
  },
};

export const HertaShadowTokens = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)',
  purple: '0 8px 16px -4px rgba(147, 51, 234, 0.3)',
  gold: '0 8px 16px -4px rgba(234, 179, 8, 0.3)',
};

export const HertaAnimationTokens = {
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
  },
  easing: {
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
};

// Composite tokens for specific UI elements
export const HertaComponentTokens = {
  card: {
    background: '#ffffff',
    border: HertaColorTokens.neutral[200],
    shadow: HertaShadowTokens.md,
    radius: HertaBorderTokens.radius.lg,
  },
  button: {
    primary: {
      background: HertaColorTokens.primary[600],
      hover: HertaColorTokens.primary[700],
      text: '#ffffff',
    },
  },
  input: {
    background: '#ffffff',
    border: HertaColorTokens.neutral[300],
    focusBorder: HertaColorTokens.primary[500],
    text: HertaColorTokens.neutral[800],
    placeholder: HertaColorTokens.neutral[400],
  },
};

export const HertaDesignTokens = {
  color: HertaColorTokens,
  spacing: HertaSpacingTokens,
  typography: HertaTypographyTokens,
  border: HertaBorderTokens,
  shadow: HertaShadowTokens,
  animation: HertaAnimationTokens,
  component: HertaComponentTokens,
};

export default HertaDesignTokens;
