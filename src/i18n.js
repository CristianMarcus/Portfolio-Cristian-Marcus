import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Importa tus archivos JSON de traducción directamente
import esTranslation from './locales/es/translation.json';
import enTranslation from './locales/en/translation.json';

i18n
  .use(LanguageDetector) // Detecta el idioma del navegador
  .use(initReactI18next) // Pasa la instancia de i18n a react-i18next
  .init({
    fallbackLng: 'es', // Idioma de respaldo si el detectado no está disponible
    debug: false, // Cambia a true para ver logs de depuración en la consola
    
    // Configuración de interpolación para evitar XSS (importante si usas HTML en tus traducciones)
    interpolation: {
      escapeValue: false, // React ya escapa valores por defecto
    },

    // Recursos de traducción
    resources: {
      es: {
        translation: esTranslation, // Usa el importado
      },
      en: {
        translation: enTranslation, // Usa el importado
      },
    },

    // Opciones para LanguageDetector (opcional, puedes personalizarlo)
    detection: {
      order: ['navigator', 'querystring', 'cookie', 'localStorage', 'sessionStorage', 'htmlTag', 'path', 'subdomain'],
      caches: ['localStorage', 'cookie'],
    },
  });

export default i18n;
