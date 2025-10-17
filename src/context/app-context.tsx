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
  companyEmail: string | null;
  setCompanyEmail: (email: string | null) => void;
  companyPhone: string | null;
  setCompanyPhone: (phone: string | null) => void;
  companyLocation: string | null;
  setCompanyLocation: (location: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [companyName, setCompanyName] = useState<string | null>('Sua Empresa');
  const [companyEmail, setCompanyEmail] = useState<string | null>(null);
  const [companyPhone, setCompanyPhone] = useState<string | null>(null);
  const [companyLocation, setCompanyLocation] = useState<string | null>(null);


  const value = useMemo(
    () => ({
      logoUrl,
      setLogoUrl,
      companyName,
      setCompanyName,
      companyEmail,
      setCompanyEmail,
      companyPhone,
      setCompanyPhone,
      companyLocation,
      setCompanyLocation,
    }),
    [logoUrl, companyName, companyEmail, companyPhone, companyLocation]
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
