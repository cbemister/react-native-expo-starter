import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@contexts/ThemeContext';
import { useAuth } from '@contexts/AuthContext';
import { Button } from '@components/ui/Button/Button';

export const HomeScreen: React.FC = () => {
  const { theme, toggleTheme, themeMode } = useTheme();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.lg,
    },
    header: {
      marginBottom: theme.spacing.xl,
    },
    title: {
      fontSize: theme.typography.fontSize.xxl,
      fontWeight: 'bold',
      color: theme.colors.text,
      marginBottom: theme.spacing.sm,
    },
    subtitle: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.textSecondary,
    },
    userInfo: {
      backgroundColor: theme.colors.surface,
      padding: theme.spacing.lg,
      borderRadius: 12,
      marginBottom: theme.spacing.xl,
    },
    userTitle: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    userEmail: {
      fontSize: theme.typography.fontSize.md,
      color: theme.colors.textSecondary,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
      fontSize: theme.typography.fontSize.lg,
      fontWeight: '600',
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    buttonContainer: {
      gap: theme.spacing.md,
    },
    themeInfo: {
      backgroundColor: theme.colors.backgroundSecondary,
      padding: theme.spacing.md,
      borderRadius: 8,
      marginBottom: theme.spacing.md,
    },
    themeText: {
      fontSize: theme.typography.fontSize.sm,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome Home!</Text>
        <Text style={styles.subtitle}>React Native Expo Starter</Text>
      </View>

      <View style={styles.userInfo}>
        <Text style={styles.userTitle}>Hello, {user?.name}!</Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Theme Controls</Text>
        <View style={styles.themeInfo}>
          <Text style={styles.themeText}>
            Current theme: {themeMode === 'light' ? '☀️ Light' : '🌙 Dark'}
          </Text>
        </View>
        <Button
          title={`Switch to ${themeMode === 'light' ? 'Dark' : 'Light'} Mode`}
          variant="outline"
          onPress={toggleTheme}
          fullWidth
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.buttonContainer}>
          <Button
            title="Sign Out"
            variant="secondary"
            onPress={handleLogout}
            fullWidth
          />
        </View>
      </View>
    </View>
  );
};
