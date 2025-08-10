'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';

type Ctx = { lang: 'ar'|'en', dir: 'rtl'|'ltr', toggle: () => void };
const DirectionCtx = createContext<Ctx>({ lang: 'ar', dir: 'rtl', toggle: () => {} });

export function DirectionProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<'ar'|'en'>(() => (typeof window !== 'undefined' && (localStorage.getItem('lang') as any)) || 'ar');
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
      document.documentElement.dir = dir;
      localStorage.setItem('lang', lang);
    }
  }, [lang, dir]);

  return (
    <DirectionCtx.Provider value={{ lang, dir, toggle: () => setLang(prev => prev === 'ar' ? 'en' : 'ar') }}>
      {children}
    </DirectionCtx.Provider>
  );
}

export function useDirection() { return useContext(DirectionCtx); }
