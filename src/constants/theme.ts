export const colors = {
  // Primary brand
  brand: '#6C4EF5',
  brandDeep: '#5B3BF6',
  brandBlue: '#4D88FF',
  brandGreen: '#21C16B',

  // Semantic
  success: '#21C16B',
  warning: '#FFCB00',
  streak: '#FF8A00',
  error: '#FF4D4F',
  info: '#4D88FF',

  // Neutrals
  ink: '#001328',
  inkMuted: '#6B7280',
  line: '#E5E7EB',
  surface: '#F6F7FB',
  canvas: '#FFFFFF',
} as const;

export const fonts = {
  regular: 'Poppins-Regular',
  medium: 'Poppins-Medium',
  semiBold: 'Poppins-SemiBold',
  bold: 'Poppins-Bold',
} as const;

export const typography = {
  h1: { fontFamily: 'Poppins-Bold', fontSize: 32, lineHeight: 38 },
  h2: { fontFamily: 'Poppins-SemiBold', fontSize: 24, lineHeight: 31 },
  h3: { fontFamily: 'Poppins-SemiBold', fontSize: 20, lineHeight: 26 },
  h4: { fontFamily: 'Poppins-Medium', fontSize: 16, lineHeight: 22 },
  bodyLarge: { fontFamily: 'Poppins-Regular', fontSize: 16, lineHeight: 26 },
  bodyMedium: { fontFamily: 'Poppins-Regular', fontSize: 14, lineHeight: 22 },
  bodySmall: { fontFamily: 'Poppins-Regular', fontSize: 13, lineHeight: 21 },
  caption: { fontFamily: 'Poppins-Regular', fontSize: 11, lineHeight: 15 },
} as const;
