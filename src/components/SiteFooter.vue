<script setup>
import { copy } from '../lang.js';

const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <div class="wrap inner">
      <div class="brand">
        <img src="/ironlynk-logo.png" alt="IronLynk" width="150" height="36" />
        <p class="tagline">{{ copy.footer.tagline }}</p>
      </div>

      <nav class="links" aria-label="IronLynk">
        <a v-for="l in copy.footer.links" :key="l.href" :href="l.href">{{ l.label }}</a>
        <a :href="`mailto:${copy.footer.contact}`">{{ copy.footer.contact }}</a>
      </nav>
    </div>

    <div class="wrap bottom">
      <span>© {{ year }} IronLynk. {{ copy.footer.rights }}</span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--border-soft);
  padding: 48px 0 32px;
  position: relative;
  z-index: 2;
}

.inner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 32px;
  flex-wrap: wrap;
}

.brand img {
  height: 34px;
  width: auto;
}

.tagline {
  margin-top: 10px;
  font-family: var(--font);
  font-style: italic;
  font-weight: 600;
  font-size: 13px;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: var(--silver-4);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  font-size: 15px;
  color: var(--silver-3);
}

.links a:hover {
  color: var(--white);
}

.bottom {
  margin-top: 36px;
  padding-top: 20px;
  border-top: 1px solid var(--border-soft);
  font-family: var(--font-cond);
  font-size: 12.5px;
  letter-spacing: 1px;
  color: var(--silver-4);
}
</style>
