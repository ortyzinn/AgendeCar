'use client';

import {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
} from 'react';

interface AppContextType {
  logoUrl: string | null;
  setLogoUrl: (url: string | null) => void;
  companyName: string | null;
  setCompanyName: (name: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState<string | null>('Sua Empresa');

  const value = useMemo(
    () => ({
      logoUrl,
      setLogoUrl,
      companyName,
      setCompanyName,
    }),
    [logoUrl, companyName]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
