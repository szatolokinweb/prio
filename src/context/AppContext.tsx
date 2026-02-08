import { createContext, useContext, useMemo } from 'react';
import type { AppState } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';

type AppContextValue = ReturnType<typeof useLocalStorage> & {
  state: AppState;
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const storage = useLocalStorage();
  const value = useMemo(
    () => ({
      ...storage,
      state: storage.state,
    }),
    [storage]
  );
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
