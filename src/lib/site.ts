export const SITE_NAME = 'Quran Family';
export const SUPPORT_EMAIL = 'support@quranfamily.app';
export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];

const rawBase = import.meta.env.BASE_URL || '/';
export const BASE = rawBase.endsWith('/') ? rawBase : rawBase + '/';
/** Site-relative path ("en/foo/" or "privacy.html") -> href including base. */
export const href = (p = '') => BASE + p.replace(/^\//, '');
/** Absolute URL including origin + base. */
export const abs = (p = '') => new URL(href(p), import.meta.env.SITE).toString();

export type PageKey = 'calculator' | 'family-plan' | 'juz-amma-plan' | 'guide' | 'about';
export const PAGES: Record<PageKey, { slug: Record<Lang, string>; kind: 'calculator' | 'family-plan' | 'juz-amma-plan' | 'article' }> = {
  calculator: { slug: { en: 'khatmah-calculator', ar: 'hasbat-khatmah' }, kind: 'calculator' },
  'family-plan': { slug: { en: 'family-khatmah-30-day-plan', ar: 'khatmat-al-usra-30-yawman' }, kind: 'family-plan' },
  'juz-amma-plan': { slug: { en: 'juz-amma-30-day-plan', ar: 'khutat-juz-amma-lil-atfal' }, kind: 'juz-amma-plan' },
  guide: { slug: { en: 'quran-with-children-in-ramadan', ar: 'alquran-fi-ramadan-ma-al-atfal' }, kind: 'article' },
  about: { slug: { en: 'about', ar: 'about' }, kind: 'article' },
};
export const PAGE_KEYS = Object.keys(PAGES) as PageKey[];
export const pagePath = (key: PageKey, lang: Lang) => `${lang}/${PAGES[key].slug[lang]}/`;
