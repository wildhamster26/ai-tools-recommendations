import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        common: require('../locales/en/common.json'),
        apps: require('../locales/en/apps.json'),
      },
      zh: {
        common: require('../locales/en/common.json'), // Fallback to English until Phase 3
        apps: require('../locales/en/apps.json'),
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
