<script setup>
import { ref, onMounted } from 'vue'
import { useTranslation } from 'i18next-vue'
import i18next from 'i18next'

const { i18next: i18n } = useTranslation()
const languages = ref({})

onMounted(() => {
  i18next.services.backendConnector.backend.getOptions((err, opts, lngs) => {
    if (err) return // TODO: handle err...
    // only the languages that are translated (supportedLngs)
    languages.value = Object.fromEntries(opts.supportedLngs.filter((lng) => lngs[lng]).map((lng) => [lng, lngs[lng]]))
  })
})
</script>

<template>
  <div class="hello">
    <h1>{{ $t('welcome') }}</h1>
    <p v-html="$t('descr')"></p>
    <i>{{ $t('new.key', 'this will be added automatically') }}</i>
    <hr />
    <div v-if="Object.keys(languages).length">
      <span v-for="(lng, index) in Object.keys(languages)" :key="lng">
        <a v-if="i18n.resolvedLanguage !== lng" @click="i18n.changeLanguage(lng)">
          {{ languages[lng].nativeName }}
        </a>
        <strong v-if="i18n.resolvedLanguage === lng">
          {{ languages[lng].nativeName }}
        </strong>
        <span v-if="index < Object.keys(languages).length - 1">&nbsp;|&nbsp;</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
h3 {
  margin: 40px 0 0;
}
a {
  color: #42b983;
  cursor: pointer;
}
</style>
