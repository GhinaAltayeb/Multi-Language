import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import en from "../locales/en/translation.json";
import de from "../locales/de/translation.json";
import ar from "../locales/ar/translation.json";
import it from "../locales/it/translation.json";
import es from "../locales/es/translation.json";
import { updateHTMLDirection } from "./rtl";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      de: { translation: de },
      es: { translation: es },
      it: { translation: it },
      ar: { translation: ar },
    },
    fallbackLng: "en",

    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      caches: ["localStorage"],
    },

    interpolation: {
      escapeValue: false,
    },
  });

i18n.on("languageChanged", (lang) => updateHTMLDirection(lang));

export default i18n;
