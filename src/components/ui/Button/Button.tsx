import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TouchableOpacityProps,
} from 'react-native';
import { useTheme } from '@contexts/ThemeContext';
import styles from './Button.module.css';

export interface ButtonProps extends Omit<TouchableOpacityProps, 'style'> {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  onPress,
  ...props
}) => {
  const { theme } = useTheme();

  const isDisabled = disabled || loading;

  // Create dynamic styles based on theme
  const dynamicStyles = StyleSheet.create({
    primary: {
      backgroundColor: theme.colors.primary,
    },
    primaryText: {
      color: theme.colors.white,
    },
    secondary: {
      backgroundColor: theme.colors.secondary,
    },
    secondaryText: {
      color: theme.colors.white,
    },
    outline: {
      backgroundColor: 'transparent',
      borderColor: theme.colors.primary,
      borderWidth: 1,
    },
    outlineText: {
      color: theme.colors.primary,
    },
    ghost: {
      backgroundColor: 'transparent',
    },
    ghostText: {
      color: theme.colors.primary,
    },
    disabled: {
      opacity: 0.5,
    },
    loading: {
      opacity: 0.7,
    },
  });

  // Combine styles based on props
  const buttonStyle: ViewStyle[] = [
    styles.button,
    styles[size],
    styles[variant],
    dynamicStyles[variant],
    fullWidth && styles.fullWidth,
    isDisabled && dynamicStyles.disabled,
    loading && dynamicStyles.loading,
    style,
  ];

  const getTextStyle = (): TextStyle[] => {
    const baseTextStyle = [styles.buttonText];
    
    switch (variant) {
      case 'primary':
        baseTextStyle.push(dynamicStyles.primaryText);
        break;
      case 'secondary':
        baseTextStyle.push(dynamicStyles.secondaryText);
        break;
      case 'outline':
        baseTextStyle.push(dynamicStyles.outlineText);
        break;
      case 'ghost':
        baseTextStyle.push(dynamicStyles.ghostText);
        break;
      default:
        baseTextStyle.push(dynamicStyles.primaryText);
    }

    if (textStyle) {
      baseTextStyle.push(textStyle);
    }

    return baseTextStyle;
  };

  const handlePress = (event: any) => {
    if (!isDisabled && onPress) {
      onPress(event);
    }
  };

  return (
    <TouchableOpacity
      style={buttonStyle}
      onPress={handlePress}
      disabled={isDisabled}
      activeOpacity={0.7}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' || variant === 'ghost' ? theme.colors.primary : theme.colors.white}
        />
      ) : (
        <>
          {leftIcon && <Text style={styles.iconLeft}>{leftIcon}</Text>}
          <Text style={getTextStyle()}>{title}</Text>
          {rightIcon && <Text style={styles.iconRight}>{rightIcon}</Text>}
        </>
      )}
    </TouchableOpacity>
  );
};
