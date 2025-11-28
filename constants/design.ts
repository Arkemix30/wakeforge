/**
 * Design System Constants
 * Based on design.json
 */

export const Colors = {
  backgrounds: {
    appBg: '#000000',
    surfaceCard: '#121212',
    surfaceElevated: '#1C1C1E',
    modalOverlay: 'rgba(0, 0, 0, 0.8)',
  },
  primary: {
    actionRed: '#FF2D35',
    actionRedGradientStart: '#FF3B30',
    actionRedGradientEnd: '#FF2D55',
    actionHover: '#D6242C',
  },
  secondary: {
    accentYellow: '#FFD700',
    accentOrange: '#FF9500',
    accentGreen: '#00C853',
    accentBlue: '#007AFF',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#8E8E93',
    tertiary: '#48484A',
    inverse: '#FFFFFF',
  },
  functional: {
    success: '#00C853',
    error: '#FF3B30',
    warning: '#FFCC00',
    inactiveToggle: '#39393D',
    activeToggle: '#FF3B30',
  },
} as const;

export const Typography = {
  displayHuge: {
    fontSize: 48,
    fontWeight: '500' as const,
    lineHeight: 57.6,
  },
  heading1: {
    fontSize: 28,
    fontWeight: '700' as const,
    lineHeight: 36.4,
  },
  heading2: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  bodyMain: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16.8,
    textTransform: 'uppercase' as const,
  },
} as const;

export const Spacing = {
  screenPadding: 16,
  cardPadding: 16,
  elementGap: 12,
} as const;

export const BorderRadius = {
  card: 16,
  button: 24,
  input: 12,
} as const;

