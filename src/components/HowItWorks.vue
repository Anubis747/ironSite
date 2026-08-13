<script setup>
import { copy } from '../lang.js';
</script>

<template>
  <section id="como-funciona" class="section rule-top">
    <div class="wrap">
      <p class="kicker">{{ copy.how.kicker }}</p>
      <h2 class="section-title">{{ copy.how.title }}</h2>

      <div class="steps">
        <article v-for="s in copy.how.steps" :key="s.n" class="step">
          <span class="n">{{ s.n }}</span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.steps {
  margin-top: 48px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.step {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 28px 26px 30px;
  position: relative;
  overflow: hidden;
}

.step::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 42px;
  height: 3px;
  background: var(--red-2);
}

.n {
  font-family: var(--font-cond);
  font-weight: 900;
  font-size: 42px;
  line-height: 1;
  color: var(--elevated);
  -webkit-text-stroke: 1px var(--border);
  display: block;
  margin-bottom: 14px;
}

h3 {
  font-family: var(--font-cond);
  font-weight: 800;
  font-size: 23px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--white);
  margin-bottom: 10px;
}

p {
  color: var(--silver-3);
  font-size: 16px;
}

@media (max-width: 880px) {
  .steps {
    grid-template-columns: 1fr;
  }
}
</style>
