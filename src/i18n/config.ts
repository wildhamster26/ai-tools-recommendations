import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import commonEN from '../locales/en/common.json';
import appsEN from '../locales/en/apps.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: commonEN,
        apps: appsEN,
      },
      zh: {
        common: commonEN, // Fallback to English until Phase 3
        apps: appsEN,
      },
    },
    fallbackLng: 'en',
    defaultNS: 'common',
    ns: ['common', 'apps'],
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;
