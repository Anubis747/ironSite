<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { copy } from '../lang.js';
import LangToggle from './LangToggle.vue';

const scrolled = ref(false);
const open = ref(false);

function onScroll() {
  scrolled.value = window.scrollY > 24;
}

function go(href) {
  open.value = false;
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
});

onUnmounted(() => window.removeEventListener('scroll', onScroll));
</script>

<template>
  <header class="nav" :class="{ solid: scrolled }">
    <div class="wrap nav-inner">
      <a class="brand" href="#topo" @click.prevent="go('#topo')">
        <img src="/ironlynk-logo.png" alt="IronLynk" width="132" height="32" />
      </a>

      <nav class="links" :aria-label="'IronLynk'">
        <a
          v-for="l in copy.nav.links"
          :key="l.href"
          :href="l.href"
          @click.prevent="go(l.href)"
          >{{ l.label }}</a
        >
      </nav>

      <div class="right">
        <LangToggle />
        <a class="btn btn--primary nav-cta" href="#lista" @click.prevent="go('#lista')">
          {{ copy.nav.cta }}
        </a>
        <button
          class="burger"
          type="button"
          :aria-expanded="open"
          aria-label="Menu"
          @click="open = !open"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>

    <div v-if="open" class="drawer">
      <a
        v-for="l in copy.nav.links"
        :key="l.href"
        :href="l.href"
        @click.prevent="go(l.href)"
        >{{ l.label }}</a
      >
      <a class="drawer-cta" href="#lista" @click.prevent="go('#lista')">{{ copy.nav.cta }}</a>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  transition: background 0.2s ease, border-color 0.2s ease;
  border-bottom: 1px solid transparent;
}

.nav.solid {
  background: rgba(0, 0, 0, 0.86);
  backdrop-filter: blur(10px);
  border-bottom-color: var(--border-soft);
}

.nav-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  height: 68px;
}

.brand img {
  height: 30px;
  width: auto;
}

.links {
  display: flex;
  gap: 28px;
  font-size: 15px;
  color: var(--silver-3);
}

.links a {
  transition: color 0.18s ease;
}

.links a:hover {
  color: var(--white);
}

.right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nav-cta {
  padding: 10px 18px;
  font-size: 14px;
}

.burger {
  display: none;
  flex-direction: column;
  gap: 4px;
  background: none;
  border: 1px solid var(--border);
  border-radius: 6px;
  padding: 9px 8px;
}

.burger span {
  display: block;
  width: 18px;
  height: 2px;
  background: var(--silver-1);
}

.drawer {
  display: none;
  flex-direction: column;
  gap: 2px;
  background: rgba(0, 0, 0, 0.96);
  border-bottom: 1px solid var(--border-soft);
  padding: 8px 20px 20px;
}

.drawer a {
  padding: 12px 0;
  border-bottom: 1px solid var(--border-soft);
  color: var(--silver-2);
  font-size: 16px;
}

.drawer-cta {
  color: var(--red-1) !important;
  font-family: var(--font-cond);
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  border-bottom: none !important;
}

@media (max-width: 940px) {
  .links {
    display: none;
  }
  .burger {
    display: flex;
  }
  .drawer {
    display: flex;
  }
}

@media (max-width: 520px) {
  .nav-cta {
    display: none;
  }
}
</style>
