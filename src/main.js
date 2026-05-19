import { createApp } from 'vue'
import installI18n from './i18n.js'
import Suspenser from './Suspenser.vue'

installI18n(createApp(Suspenser)).mount('#app')
