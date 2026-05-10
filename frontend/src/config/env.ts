// ============================================
// SportzFlex - Environment Configuration
// ============================================

import Config from 'react-native-config';

interface EnvConfig {
  API_BASE_URL: string;
  SOCKET_URL: string;
  GOOGLE_WEB_CLIENT_ID: string;
  CLOUDINARY_CLOUD_NAME: string;
  CLOUDINARY_UPLOAD_PRESET: string;
  ENVIRONMENT: 'development' | 'staging' | 'production';
  ENABLE_LOGS: boolean;
}

const getEnvConfig = (): EnvConfig => {
  return {
    API_BASE_URL: Config.API_BASE_URL || 'http://localhost:3000/api',
    SOCKET_URL: Config.SOCKET_URL || 'http://localhost:3000',
    GOOGLE_WEB_CLIENT_ID: Config.GOOGLE_WEB_CLIENT_ID || '',
    CLOUDINARY_CLOUD_NAME: Config.CLOUDINARY_CLOUD_NAME || '',
    CLOUDINARY_UPLOAD_PRESET: Config.CLOUDINARY_UPLOAD_PRESET || '',
    ENVIRONMENT: (Config.ENVIRONMENT as EnvConfig['ENVIRONMENT']) || 'development',
    ENABLE_LOGS: Config.ENABLE_LOGS === 'true' || __DEV__,
  };
};

export const env = getEnvConfig();

export const isDev = env.ENVIRONMENT === 'development';
export const isStaging = env.ENVIRONMENT === 'staging';
export const isProd = env.ENVIRONMENT === 'production';
