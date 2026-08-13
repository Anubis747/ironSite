<script setup>
import { computed, ref } from 'vue';
import { copy } from '../lang.js';

const activeId = ref('aluno');
const active = computed(
  () => copy.value.audiences.tabs.find((t) => t.id === activeId.value) || copy.value.audiences.tabs[0],
);
</script>

<template>
  <section id="para-quem" class="section rule-top">
    <div class="wrap">
      <p class="kicker">{{ copy.audiences.kicker }}</p>
      <h2 class="section-title">{{ copy.audiences.title }}</h2>

      <div class="tabs" role="tablist">
        <button
          v-for="t in copy.audiences.tabs"
          :key="t.id"
          type="button"
          role="tab"
          :aria-selected="activeId === t.id"
          :class="{ on: activeId === t.id }"
          @click="activeId = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <div class="panel" role="tabpanel">
        <h3>{{ active.headline }}</h3>
        <ul>
          <li v-for="(item, i) in active.items" :key="i">
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
              <path
                d="M2 8.6l3.6 3.6L14 3.8"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="square"
              />
            </svg>
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 40px;
}

.tabs button {
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 10px 22px;
  color: var(--silver-3);
  font-family: var(--font-cond);
  font-weight: 700;
  font-size: 14.5px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  transition: all 0.18s ease;
}

.tabs button:hover {
  color: var(--white);
  border-color: var(--silver-4);
}

.tabs button.on {
  background: var(--red-2);
  border-color: var(--red-2);
  color: #fff;
}

.panel {
  margin-top: 28px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 34px 32px;
}

h3 {
  font-family: var(--font-cond);
  font-weight: 800;
  font-size: clamp(22px, 3.2vw, 32px);
  line-height: 1.14;
  text-transform: uppercase;
  color: var(--white);
  max-width: 24ch;
  margin-bottom: 26px;
}

ul {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px 30px;
}

li {
  display: flex;
  gap: 12px;
  align-items: baseline;
  color: var(--silver-2);
  font-size: 16px;
  line-height: 1.55;
}

svg {
  flex: none;
  color: var(--red-1);
  transform: translateY(2px);
}

@media (max-width: 880px) {
  ul {
    grid-template-columns: 1fr;
  }
  .panel {
    padding: 26px 22px;
  }
}
</style>
