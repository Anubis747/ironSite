<script setup>
import { copy } from '../lang.js';
import WaitlistForm from './WaitlistForm.vue';
</script>

<template>
  <section class="section section--tight rule-top final">
    <div class="wrap inner">
      <div>
        <h2 class="section-title">{{ copy.finalCta.title }}</h2>
        <p class="section-sub">{{ copy.finalCta.text }}</p>
      </div>
      <WaitlistForm />
    </div>
  </section>
</template>

<style scoped>
.final {
  background:
    radial-gradient(ellipse at 50% 120%, rgba(220, 38, 38, 0.16) 0%, transparent 62%),
    var(--black);
}

.inner {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 40px;
  align-items: center;
}

@media (max-width: 900px) {
  .inner {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}
</style>
