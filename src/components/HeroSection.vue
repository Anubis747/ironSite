<script setup>
import { copy } from '../lang.js';
import WaitlistForm from './WaitlistForm.vue';
</script>

<template>
  <section id="topo" class="hero">
    <div class="wrap hero-inner">
      <p class="eyebrow">{{ copy.hero.eyebrow }}</p>

      <h1>
        {{ copy.hero.title }}<br />
        <span class="accent">{{ copy.hero.titleAccent }}</span>
      </h1>

      <p class="sub">{{ copy.hero.subtitle }}</p>

      <div id="lista" class="cta">
        <p class="form-label">{{ copy.hero.formLabel }}</p>
        <WaitlistForm />
      </div>

      <div class="stores">
        <span class="stores-label">{{ copy.hero.storeSoon }}</span>
        <span v-for="s in copy.hero.stores" :key="s" class="store">{{ s }}</span>
        <span class="stores-note">{{ copy.hero.note }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 150px 0 84px;
}

.hero-inner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.eyebrow {
  font-family: var(--font-cond);
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--silver-4);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 6px 16px;
  margin-bottom: 28px;
}

h1 {
  font-family: var(--font-cond);
  font-weight: 900;
  font-size: clamp(40px, 8.2vw, 88px);
  line-height: 0.98;
  letter-spacing: -1.5px;
  text-transform: uppercase;
  color: var(--white);
}

.accent {
  color: var(--red-1);
}

.sub {
  margin-top: 24px;
  max-width: 60ch;
  font-size: clamp(17px, 2.2vw, 20px);
  color: var(--silver-2);
}

.cta {
  margin-top: 40px;
  width: 100%;
  scroll-margin-top: 90px;
}

.form-label {
  font-family: var(--font-cond);
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--silver-3);
  margin-bottom: 12px;
}

.stores {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 36px;
  font-size: 13px;
}

.stores-label {
  font-family: var(--font-cond);
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--silver-4);
}

.store {
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 5px 14px;
  color: var(--silver-2);
  background: rgba(17, 17, 20, 0.6);
  font-weight: 600;
}

.stores-note {
  color: var(--silver-4);
  margin-left: 4px;
}

@media (max-width: 760px) {
  .hero {
    padding: 120px 0 64px;
  }
}
</style>
