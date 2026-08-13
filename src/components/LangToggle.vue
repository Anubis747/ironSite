<script setup>
import { lang, setLang } from '../lang.js';
</script>

<template>
  <div class="lang" role="group" aria-label="Idioma / Language">
    <button
      type="button"
      :class="{ active: lang === 'pt' }"
      :aria-pressed="lang === 'pt'"
      @click="setLang('pt')"
    >
      PT
    </button>
    <button
      type="button"
      :class="{ active: lang === 'en' }"
      :aria-pressed="lang === 'en'"
      @click="setLang('en')"
    >
      EN
    </button>
  </div>
</template>

<style scoped>
.lang {
  display: flex;
  gap: 2px;
  border: 1px solid var(--border);
  border-radius: 6px;
  overflow: hidden;
  background: rgba(17, 17, 20, 0.7);
  flex: none;
}

button {
  background: transparent;
  border: none;
  color: var(--silver-4);
  font-family: var(--font-cond);
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 1px;
  padding: 6px 12px;
  transition: background 0.18s ease, color 0.18s ease;
}

button.active {
  background: var(--red-2);
  color: #fff;
}

button:not(.active):hover {
  color: var(--silver-1);
}
</style>
