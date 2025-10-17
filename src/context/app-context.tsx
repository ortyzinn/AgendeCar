'use client';

import {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
  useEffect,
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

const useLocalStorage = <T>(key: string, initialValue: T): [T, (value: T) => void] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.log(error);
    }
  };
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const item = window.localStorage.getItem(key);
      if (item) {
        setStoredValue(JSON.parse(item));
      }
    }
  }, [key]);

  return [storedValue, setValue];
};


export function AppProvider({ children }: { children: ReactNode }) {
  const [logoUrl, setLogoUrl] = useLocalStorage<string | null>('app-logo-url', null);
  const [companyName, setCompanyName] = useLocalStorage<string | null>('app-company-name','Sua Empresa');
  const [companyEmail, setCompanyEmail] = useLocalStorage<string | null>('app-company-email', null);
  const [companyPhone, setCompanyPhone] = useLocalStorage<string | null>('app-company-phone', null);
  const [companyLocation, setCompanyLocation] = useLocalStorage<string | null>('app-company-location', null);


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
    [logoUrl, companyName, companyEmail, companyPhone, companyLocation, setLogoUrl, setCompanyName, setCompanyEmail, setCompanyPhone, setCompanyLocation]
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
