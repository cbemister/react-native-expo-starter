import Constants from 'expo-constants';

export interface EnvironmentConfig {
  NODE_ENV: string;
  NEON_DATABASE_URL: string;
  AUTH_MODE: 'mock' | 'firebase' | 'auth0' | 'supabase';
  FIREBASE_API_KEY?: string;
  FIREBASE_AUTH_DOMAIN?: string;
  FIREBASE_PROJECT_ID?: string;
  API_BASE_URL: string;
  API_TIMEOUT: number;
  APP_NAME: string;
  APP_VERSION: string;
  APP_ENVIRONMENT: string;
  ENABLE_ANALYTICS: boolean;
  ENABLE_CRASH_REPORTING: boolean;
  ENABLE_PUSH_NOTIFICATIONS: boolean;
}

const getEnvironmentVariable = (key: string, defaultValue?: string): string => {
  const value = Constants.expoConfig?.extra?.[key] || process.env[key] || defaultValue;
  if (!value && !defaultValue) {
    console.warn(`Environment variable ${key} is not set`);
  }
  return value || '';
};

const getBooleanEnvironmentVariable = (key: string, defaultValue: boolean = false): boolean => {
  const value = getEnvironmentVariable(key);
  return value === 'true' || value === '1' || (value === '' && defaultValue);
};

const getNumberEnvironmentVariable = (key: string, defaultValue: number): number => {
  const value = getEnvironmentVariable(key);
  const parsed = parseInt(value, 10);
  return isNaN(parsed) ? defaultValue : parsed;
};

export const environment: EnvironmentConfig = {
  NODE_ENV: getEnvironmentVariable('NODE_ENV', 'development'),
  NEON_DATABASE_URL: getEnvironmentVariable('NEON_DATABASE_URL', ''),
  AUTH_MODE: getEnvironmentVariable('AUTH_MODE', 'mock') as EnvironmentConfig['AUTH_MODE'],
  FIREBASE_API_KEY: getEnvironmentVariable('FIREBASE_API_KEY'),
  FIREBASE_AUTH_DOMAIN: getEnvironmentVariable('FIREBASE_AUTH_DOMAIN'),
  FIREBASE_PROJECT_ID: getEnvironmentVariable('FIREBASE_PROJECT_ID'),
  API_BASE_URL: getEnvironmentVariable('API_BASE_URL', 'https://api.yourapp.com'),
  API_TIMEOUT: getNumberEnvironmentVariable('API_TIMEOUT', 10000),
  APP_NAME: getEnvironmentVariable('APP_NAME', 'React Native Starter'),
  APP_VERSION: getEnvironmentVariable('APP_VERSION', '1.0.0'),
  APP_ENVIRONMENT: getEnvironmentVariable('APP_ENVIRONMENT', 'development'),
  ENABLE_ANALYTICS: getBooleanEnvironmentVariable('ENABLE_ANALYTICS', false),
  ENABLE_CRASH_REPORTING: getBooleanEnvironmentVariable('ENABLE_CRASH_REPORTING', false),
  ENABLE_PUSH_NOTIFICATIONS: getBooleanEnvironmentVariable('ENABLE_PUSH_NOTIFICATIONS', false),
};

export const isDevelopment = environment.NODE_ENV === 'development';
export const isProduction = environment.NODE_ENV === 'production';
export const isTest = environment.NODE_ENV === 'test';
