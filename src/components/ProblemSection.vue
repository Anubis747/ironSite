<script setup>
import { copy } from '../lang.js';
</script>

<template>
  <section class="section rule-top problem">
    <div class="wrap">
      <p class="kicker">{{ copy.problem.kicker }}</p>
      <h2 class="section-title">{{ copy.problem.title }}</h2>

      <ul class="list">
        <li v-for="(item, i) in copy.problem.items" :key="i">
          <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>
          <span>{{ item }}</span>
        </li>
      </ul>

      <p class="close">{{ copy.problem.close }}</p>
    </div>
  </section>
</template>

<style scoped>
.problem {
  background: linear-gradient(180deg, rgba(17, 17, 20, 0.5) 0%, transparent 100%);
}

.list {
  list-style: none;
  margin-top: 40px;
  display: grid;
  gap: 2px;
  max-width: 900px;
}

.list li {
  display: flex;
  gap: 18px;
  align-items: baseline;
  padding: 18px 0;
  border-bottom: 1px solid var(--border-soft);
  color: var(--silver-2);
  font-size: 17px;
}

.num {
  font-family: var(--font-cond);
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 1px;
  color: var(--red-3);
  flex: none;
  width: 26px;
}

.close {
  margin-top: 36px;
  font-family: var(--font-cond);
  font-weight: 800;
  font-size: clamp(21px, 3.4vw, 30px);
  line-height: 1.2;
  text-transform: uppercase;
  color: var(--white);
  border-left: 3px solid var(--red-2);
  padding-left: 18px;
  max-width: 26ch;
}
</style>
