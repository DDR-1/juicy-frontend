// Design tokens ported from the Juicy demo prototype (demo.jsx) so native
// screens match the reference design exactly.

export const JuicyColors = {
  primary: '#0D7A4A',
  primaryDark: '#095C38',
  secondary: '#FF8A00',
  bg: '#F7F8F5',
  surface: '#FFFFFF',
  accentLight: '#E4F3EA',
  ink: '#16241C',
  inkSoft: '#5C6C61',
  line: '#EDF1EC',
  error: '#C0392B',
  white: '#FFFFFF',
} as const;

export const JuicyFonts = {
  display: 'SpaceGrotesk_700Bold',
  displaySemiBold: 'SpaceGrotesk_600SemiBold',
  displayMedium: 'SpaceGrotesk_500Medium',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  bodyBold: 'Inter_700Bold',
  mono: 'JetBrainsMono_500Medium',
  monoSemiBold: 'JetBrainsMono_600SemiBold',
} as const;

export const JuicyRadii = {
  sm: 8,
  md: 12,
  lg: 14,
  xl: 16,
  xxl: 18,
  pill: 999,
} as const;

export const JuicySpacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 12,
  four: 16,
  five: 20,
  six: 24,
  seven: 32,
} as const;

export const JuicyShadow = {
  sm: {
    shadowColor: '#142818',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  md: {
    shadowColor: '#142818',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  btn: {
    shadowColor: JuicyColors.primary,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
} as const;
