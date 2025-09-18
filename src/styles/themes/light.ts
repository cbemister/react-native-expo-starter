import { Colors, Theme } from '@types/theme';
import { spacing, typography, breakpoints } from './base';

export const lightColors: Colors = {
  // Primary colors
  primary: '#007AFF',
  primaryLight: '#4DA3FF',
  primaryDark: '#0056CC',
  
  // Secondary colors
  secondary: '#5856D6',
  secondaryLight: '#8B89E8',
  secondaryDark: '#3F3EA3',
  
  // Background colors
  background: '#FFFFFF',
  backgroundSecondary: '#F8F9FA',
  surface: '#FFFFFF',
  
  // Text colors
  text: '#1C1C1E',
  textSecondary: '#6C6C70',
  textMuted: '#8E8E93',
  
  // Status colors
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF3B30',
  info: '#007AFF',
  
  // Border colors
  border: '#E5E5EA',
  borderLight: '#F2F2F7',
  
  // Other colors
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
};

export const lightTheme: Theme = {
  mode: 'light',
  colors: lightColors,
  spacing,
  typography,
  breakpoints,
};
