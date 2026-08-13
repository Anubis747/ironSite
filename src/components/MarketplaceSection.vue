<script setup>
import { copy } from '../lang.js';
</script>

<template>
  <section class="section rule-top">
    <div class="wrap grid">
      <div>
        <p class="kicker">{{ copy.marketplace.kicker }}</p>
        <h2 class="section-title">{{ copy.marketplace.title }}</h2>
        <p class="section-sub">{{ copy.marketplace.text }}</p>

        <ul class="bullets">
          <li v-for="(b, i) in copy.marketplace.bullets" :key="i">{{ b }}</li>
        </ul>
      </div>

      <aside class="pro">
        <h3>{{ copy.marketplace.proTitle }}</h3>
        <p>{{ copy.marketplace.proText }}</p>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 44px;
  align-items: start;
}

.bullets {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 28px;
}

.bullets li {
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 7px 16px;
  font-size: 14px;
  color: var(--silver-2);
  background: rgba(17, 17, 20, 0.55);
}

.pro {
  background: var(--panel);
  border: 1px solid var(--border);
  border-left: 3px solid var(--red-2);
  border-radius: var(--radius);
  padding: 30px 28px;
  margin-top: 14px;
}

.pro h3 {
  font-family: var(--font-cond);
  font-weight: 800;
  font-size: 22px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--white);
  margin-bottom: 12px;
}

.pro p {
  color: var(--silver-3);
  font-size: 16px;
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
