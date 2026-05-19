import I18NextVue from 'i18next-vue'
import i18next from 'i18next'
import Backend from 'i18next-locize-backend'
import LanguageDetector from 'i18next-browser-languagedetector'
import LastUsed from 'locize-lastused'
import { locizePlugin } from 'locize'

const isProduction = import.meta.env.PROD

const locizeOptions = {
  projectId: import.meta.env.VITE_LOCIZE_PROJECTID,
  // Dev-only — set in .env.development. Never bundle a write-enabled key
  // into production. The Vite build only reads VITE_LOCIZE_APIKEY when
  // the matching .env file is present, and .env.production omits it.
  apiKey: import.meta.env.VITE_LOCIZE_APIKEY,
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

if (!isProduction) {
  // locize-lastused sets a timestamp on every translation segment so
  // unused keys can later be cleaned up. Dev-only — see
  // https://github.com/locize/locize-lastused
  i18next.use(LastUsed)
}

export const i18nextPromise = i18next
  // locize in-context editor — opens with ?locize=true
  .use(locizePlugin)
  // i18next-locize-backend — loads translations from the Locize CDN and
  // saves new keys via saveMissing.
  // https://github.com/locize/i18next-locize-backend
  .use(Backend)
  // detect user language — https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  .init({
    debug: !isProduction,
    fallbackLng: 'en',
    saveMissing: !isProduction,
    backend: locizeOptions,
    locizeLastUsed: locizeOptions,
  })

export default function installI18n(app) {
  app.use(I18NextVue, { i18next })
  return app
}
