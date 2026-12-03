
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './locales/es.json'
import en from './locales/en.json'
import pt from './locales/pt.json'

const saved = localStorage.getItem('app_language') || 'pt'

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
    pt: { translation: pt },
  },
  lng: saved,
  fallbackLng: 'pt',
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
