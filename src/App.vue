<script setup>
import TranslationShowCase from './components/TranslationShowCase.vue'
import { i18nextPromise } from './i18n.js'

// Wait for i18next to load its initial translations before rendering.
// Pairs with the <Suspense> in Suspenser.vue.
await i18nextPromise
</script>

<template>
  <img alt="Vue logo" src="./assets/logo.png" />
  <TranslationShowCase />
</template>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
