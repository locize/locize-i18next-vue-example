import I18NextVue from 'i18next-vue'
import i18next from 'i18next'
import Backend from 'i18next-locize-backend'
import LanguageDetector from 'i18next-browser-languagedetector'
import { locizePlugin } from 'locize'

const isDev = import.meta.env.DEV

const locizeOptions = {
  projectId: import.meta.env.VITE_LOCIZE_PROJECTID,
  // Dev-only: set it in .env.development.local (gitignored), never where you
  // build for production. Vite inlines VITE_* values into the bundle.
  apiKey: isDev ? import.meta.env.VITE_LOCIZE_APIKEY : undefined,
  version: import.meta.env.VITE_LOCIZE_VERSION,
  // CDN endpoint your Locize project lives on:
  //   'standard' → https://api.lite.locize.app — BunnyCDN, free for
  //                generous monthly volumes, 1-hour cache, public-only.
  //                Default for newly created Locize projects.
  //   'pro'      → https://api.locize.app — CloudFront, paid, supports
  //                private downloads, custom caching, namespace backups.
  // The shipped demo project is on the Pro CDN.
  // See https://www.locize.com/docs/integration/cdn-types-standard-vs-pro
  cdnType: 'pro',
}

export const i18nextPromise = i18next
  // InContext editor of Locize (opens with ?incontext=true)
  .use(locizePlugin)
  // i18next-locize-backend
  // loads translations from your project, saves new keys to it (saveMissing: true)
  // https://github.com/locize/i18next-locize-backend
  .use(Backend)
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init({
    debug: isDev,
    fallbackLng: 'en',
    saveMissing: isDev,
    backend: locizeOptions,
  })

export default function installI18n(app) {
  app.use(I18NextVue, { i18next })
  return app
}
