// ============================================
// SportzFlex - React Query Provider Setup
// ============================================

import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { API_CONSTANTS } from '../constants';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: API_CONSTANTS.STALE_TIME,
      gcTime: API_CONSTANTS.CACHE_TIME,
      retry: API_CONSTANTS.RETRY_COUNT,
      retryDelay: (attemptIndex) =>
        Math.min(API_CONSTANTS.RETRY_DELAY * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
    },
  },
});

interface QueryProviderProps {
  children: React.ReactNode;
}

export const QueryProvider: React.FC<QueryProviderProps> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

export { queryClient };
