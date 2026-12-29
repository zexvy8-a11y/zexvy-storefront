'use client';
import {createContext, useContext, useMemo, useState} from 'react';
import {useRouter} from 'next/navigation';
import {LANG_COOKIE, dirFor, normalizeLocale, t as translate} from '../lib/i18n';

const LocaleContext = createContext({
  locale: 'en',
  dir: 'ltr',
  t: (key, vars) => translate('en', key, vars),
  setLocale: () => {}
});

export function LocaleProvider({initial = 'en', children}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState(normalizeLocale(initial));
  const value = useMemo(() => ({
    locale,
    dir: dirFor(locale),
    t: (key, vars) => translate(locale, key, vars),
    setLocale(next) {
      const locale = normalizeLocale(next);
      document.cookie = `${LANG_COOKIE}=${locale};path=/;max-age=31536000;samesite=lax`;
      document.documentElement.lang = locale;
      document.documentElement.dir = dirFor(locale);
      setLocaleState(locale);
      router.refresh();
    }
  }), [locale, router]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n() {
  return useContext(LocaleContext);
}
