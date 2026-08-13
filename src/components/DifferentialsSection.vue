<script setup>
import { copy } from '../lang.js';
</script>

<template>
  <section id="diferenciais" class="section rule-top diff">
    <div class="wrap">
      <p class="kicker">{{ copy.differentials.kicker }}</p>
      <h2 class="section-title">{{ copy.differentials.title }}</h2>

      <div class="grid">
        <article v-for="(d, i) in copy.differentials.items" :key="i" class="item">
          <span class="tag">{{ d.tag }}</span>
          <h3>{{ d.title }}</h3>
          <p>{{ d.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.diff {
  background: linear-gradient(180deg, transparent 0%, rgba(17, 17, 20, 0.6) 50%, transparent 100%);
}

.grid {
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.item {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 30px 28px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.item:hover {
  border-color: #3a2020;
  transform: translateY(-2px);
}

.tag {
  display: inline-block;
  font-family: var(--font-cond);
  font-weight: 700;
  font-size: 11.5px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--red-1);
  background: rgba(220, 38, 38, 0.12);
  border: 1px solid rgba(220, 38, 38, 0.3);
  border-radius: 999px;
  padding: 4px 12px;
  margin-bottom: 18px;
}

h3 {
  font-family: var(--font-cond);
  font-weight: 800;
  font-size: clamp(20px, 2.6vw, 26px);
  line-height: 1.15;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  color: var(--white);
  margin-bottom: 12px;
}

p {
  color: var(--silver-3);
  font-size: 16px;
}

@media (max-width: 880px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
