# i18next-vue + [Locize](https://www.locize.com/?from=locize-i18next-vue-example) example

A minimal Vue 3.5 sample showing how to load translations from
[Locize](https://www.locize.com/?from=locize-i18next-vue-example) into
[i18next-vue](https://github.com/i18next/i18next-vue) — the i18next-team
binding for Vue. Companion blog post:
[Vue localization: internationalize with i18next](https://www.locize.com/blog/i18next-vue?from=locize-i18next-vue-example).

Stack: Vue 3.5 · i18next-vue 5 · i18next 27 · i18next-locize-backend 10 ·
i18next-browser-languagedetector 8 · locize (InContext editor) · Vite 8.

## Getting started

1. Create a free account and a project at
   <https://www.locize.com/?from=locize-i18next-vue-example>, then grab
   your project id and an API key.
2. Either put your project id into the `.env*` files
   (`VITE_LOCIZE_PROJECTID`), or keep the shipped demo project id to try
   it out first. No API key is shipped: for `saveMissing`, put yours into
   `.env.development.local` (gitignored) as `VITE_LOCIZE_APIKEY=...`.
3. With Node 22 or newer: `npm install && npm run dev`, then open <http://localhost:5173>.

## What's in this example

### `src/i18n.js` — the integration surface

Wires together four i18next pieces:

- [`i18next-locize-backend`](https://github.com/locize/i18next-locize-backend)
  loads translations from the Locize CDN and (in dev) pushes new keys
  back via `saveMissing`.
- [`i18next-browser-languagedetector`](https://github.com/i18next/i18next-browser-languageDetector)
  detects the user's preferred language from URL/cookie/navigator.
- [`locize`](https://github.com/locize/locize) plugin enables the
  InContext editor: append `?incontext=true` to the URL to translate
  inline.
- [`i18next-vue`](https://github.com/i18next/i18next-vue) installs the
  `$t` / `$i18next` magic and the `useTranslation()` composition helper.

### Locize CDN endpoint

Locize ships two CDN infrastructures (full comparison at
[CDN types: Standard vs. Pro](https://www.locize.com/docs/integration/cdn-types-standard-vs-pro?from=locize-i18next-vue-example)):

- **Standard CDN** at `api.lite.locize.app` — BunnyCDN-backed, free for
  generous monthly volumes, 1-hour fixed cache, public-only. Default
  for newly created Locize projects.
- **Pro CDN** at `api.locize.app` — CloudFront-backed, paid, supports
  private downloads, custom caching, namespace backups.

The shipped demo project lives on the Pro CDN, which is why
`src/i18n.js` sets `cdnType: 'pro'`. If you swap in your own Locize
project, flip `cdnType` to match (`'standard'` for `api.lite.locize.app`,
`'pro'` for `api.locize.app`).

### Production safety

The write-enabled `VITE_LOCIZE_APIKEY` belongs in `.env.development.local`
only (gitignored); no key is committed. Never set it where you build
for production: Vite inlines `VITE_*` values into the bundle. The
API key and `saveMissing` are gated on `import.meta.env.DEV` for the
same reason: both are dev-only.

### Language switcher

`src/components/TranslationShowCase.vue` asks Locize which languages the
project has (`getOptions` of `i18next-locize-backend`) and lists those
that are at least 90% translated. A language you add in Locize shows up
once it is translated, without a change to the app.

### Keys the app no longer uses

[i18next-cli](https://www.i18next.com/cli) finds the keys your code no
longer uses by comparing your code with your translation files. It reads
`.vue` files only with a plugin, such as the community plugin
[i18next-cli-vue](https://github.com/PBK-B/i18next-cli-vue). This example
keeps its translations only in Locize, so there are no files to compare
with. How to find unused keys in each setup:
[remove unused keys](https://www.locize.com/docs/best-practices?from=locize-i18next-vue-example#6-remove-unused-keys).

### `<Suspense>` for async i18n boot

`src/Suspenser.vue` wraps `App.vue` in `<Suspense>`. `App.vue`'s
`<script setup>` calls `await i18nextPromise` — so the loading state in
the Suspenser shows while translations are being fetched, then the app
renders once they're ready.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server on <http://localhost:5173> |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build locally |

## Related

- [Locize platform docs](https://www.locize.com/docs?from=locize-i18next-vue-example)
- [i18next-vue documentation](https://i18next.github.io/i18next-vue/)
- [How to properly internationalize a Vue application using i18next](https://dev.to/adrai/how-to-properly-internationalize-a-vue-application-using-i18next-1doj)
- [`locizer`](https://github.com/locize/locizer) — lightweight client for
  Locize, used in the
  [vue-i18n example](https://github.com/locize/locizer/tree/master/example/vue)
