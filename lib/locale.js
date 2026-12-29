import {cookies} from 'next/headers';
import {LANG_COOKIE, normalizeLocale, t as translate, dirFor} from './i18n';

export async function getLocale() {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return normalizeLocale(value);
}

export async function getI18n() {
  const locale = await getLocale();
  return {
    locale,
    dir: dirFor(locale),
    t: (key, vars) => translate(locale, key, vars)
  };
}
