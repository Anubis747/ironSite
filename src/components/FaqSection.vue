<script setup>
import { ref } from 'vue';
import { copy } from '../lang.js';

const openIndex = ref(0);

function toggle(i) {
  openIndex.value = openIndex.value === i ? -1 : i;
}
</script>

<template>
  <section id="faq" class="section rule-top">
    <div class="wrap">
      <p class="kicker">{{ copy.faq.kicker }}</p>
      <h2 class="section-title">{{ copy.faq.title }}</h2>

      <div class="list">
        <div v-for="(item, i) in copy.faq.items" :key="i" class="item" :class="{ open: openIndex === i }">
          <h3>
            <button type="button" :aria-expanded="openIndex === i" @click="toggle(i)">
              <span>{{ item.q }}</span>
              <span class="sign" aria-hidden="true"></span>
            </button>
          </h3>
          <p v-show="openIndex === i">{{ item.a }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.list {
  margin-top: 40px;
  max-width: 880px;
  border-top: 1px solid var(--border-soft);
}

.item {
  border-bottom: 1px solid var(--border-soft);
}

h3 {
  margin: 0;
  font-weight: inherit;
  font-size: inherit;
}

button {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  background: none;
  border: none;
  padding: 20px 0;
  text-align: left;
  color: var(--silver-1);
  font-family: var(--font-cond);
  font-weight: 700;
  font-size: clamp(17px, 2.2vw, 20px);
  letter-spacing: 0.3px;
  text-transform: uppercase;
  transition: color 0.18s ease;
}

button:hover {
  color: var(--white);
}

.sign {
  flex: none;
  position: relative;
  width: 14px;
  height: 14px;
}

.sign::before,
.sign::after {
  content: '';
  position: absolute;
  background: var(--red-1);
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.sign::before {
  top: 6px;
  left: 0;
  width: 14px;
  height: 2px;
}

.sign::after {
  top: 0;
  left: 6px;
  width: 2px;
  height: 14px;
}

.item.open .sign::after {
  transform: rotate(90deg);
  opacity: 0;
}

.item p {
  padding: 0 0 24px;
  color: var(--silver-3);
  font-size: 16.5px;
  max-width: 72ch;
}
</style>
