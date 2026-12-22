import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import fr from './fr.json'
import en from './en.json'

const supported = ['fr', 'en']
const systemLang = navigator.language.split('-')[0]

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    en: { translation: en }
  },
  lng: supported.includes(systemLang) ? systemLang : 'fr',
  fallbackLng: 'fr',
  interpolation: { escapeValue: false }
})
