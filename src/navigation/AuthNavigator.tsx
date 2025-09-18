import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useTheme } from '@contexts/ThemeContext';
import { AuthStackParamList } from './types';
import { LoginScreen } from '@screens/auth/LoginScreen';

const Stack = createStackNavigator<AuthStackParamList>();

export const AuthNavigator: React.FC = () => {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: theme.colors.background },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      {/* Add Register and ForgotPassword screens here */}
    </Stack.Navigator>
  );
};
