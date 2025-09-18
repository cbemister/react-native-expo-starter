import { Colors, Theme } from '@types/theme';
import { spacing, typography, breakpoints } from './base';

export const darkColors: Colors = {
  // Primary colors
  primary: '#0A84FF',
  primaryLight: '#4DA3FF',
  primaryDark: '#0056CC',
  
  // Secondary colors
  secondary: '#5E5CE6',
  secondaryLight: '#8B89E8',
  secondaryDark: '#3F3EA3',
  
  // Background colors
  background: '#000000',
  backgroundSecondary: '#1C1C1E',
  surface: '#2C2C2E',
  
  // Text colors
  text: '#FFFFFF',
  textSecondary: '#EBEBF5',
  textMuted: '#8E8E93',
  
  // Status colors
  success: '#30D158',
  warning: '#FF9F0A',
  error: '#FF453A',
  info: '#64D2FF',
  
  // Border colors
  border: '#38383A',
  borderLight: '#48484A',
  
  // Other colors
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
};

export const darkTheme: Theme = {
  mode: 'dark',
  colors: darkColors,
  spacing,
  typography,
  breakpoints,
};
