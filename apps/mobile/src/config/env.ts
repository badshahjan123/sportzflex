import Config from 'react-native-config';

export const env = {
  API_URL: Config.API_URL || 'http://localhost:3000/api',
  SOCKET_URL: Config.SOCKET_URL || 'http://localhost:3000',
  NODE_ENV: Config.NODE_ENV || 'development',
};

export const isDev = env.NODE_ENV === 'development';
