<script setup>
import { computed } from 'vue';
import { copy, useDocumentMeta } from './lang.js';
import LangToggle from './components/LangToggle.vue';

const s = computed(() => copy.value.support);
const year = new Date().getFullYear();

useDocumentMeta(() => ({
  title: copy.value.support.metaTitle,
  description: copy.value.support.metaDescription,
}));
</script>

<template>
  <div class="page">
    <header class="top wrap">
      <a href="/"><img src="/ironlynk-logo.png" alt="IronLynk" width="140" height="34" /></a>
      <LangToggle />
    </header>

    <main class="wrap content">
      <h1>{{ s.title }}</h1>
      <p class="intro">{{ s.intro }}</p>

      <div class="email-card">
        <span class="label">{{ s.emailLabel }}</span>
        <a class="email" :href="`mailto:${copy.footer.contact}`">{{ copy.footer.contact }}</a>
      </div>

      <section v-for="(sec, i) in s.sections" :key="i" class="block">
        <h2>{{ sec.title }}</h2>
        <ul>
          <li v-for="(item, j) in sec.items" :key="j">{{ item }}</li>
        </ul>
      </section>

      <p class="links">
        <a v-for="l in copy.footer.links.slice(0, 2)" :key="l.href" :href="l.href">{{ l.label }}</a>
        <a href="/">{{ s.backHome }}</a>
      </p>
    </main>

    <footer class="wrap foot">© {{ year }} IronLynk. {{ copy.footer.rights }}</footer>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.wrap {
  max-width: 760px;
}

.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 32px;
  padding-bottom: 8px;
}

.top img {
  height: 32px;
  width: auto;
}

.content {
  flex: 1;
  padding-top: 24px;
  padding-bottom: 72px;
}

h1 {
  font-family: var(--font-cond);
  font-weight: 900;
  font-size: clamp(34px, 7vw, 54px);
  line-height: 1;
  letter-spacing: -0.5px;
  text-transform: uppercase;
  color: var(--white);
  margin-bottom: 16px;
}

.intro {
  color: var(--silver-2);
  font-size: 17.5px;
  max-width: 62ch;
}

.email-card {
  margin: 32px 0 8px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 3px solid var(--red-2);
  border-radius: var(--radius);
  padding: 20px 24px;
}

.label {
  display: block;
  font-family: var(--font-cond);
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--silver-4);
  margin-bottom: 4px;
}

.email {
  font-size: 21px;
  font-weight: 600;
  color: var(--red-1);
}

.email:hover {
  text-decoration: underline;
}

.block {
  margin-top: 40px;
}

h2 {
  font-family: var(--font-cond);
  font-weight: 800;
  font-size: 21px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--white);
  margin-bottom: 14px;
}

ul {
  padding-left: 20px;
}

li {
  color: var(--silver-2);
  margin-bottom: 8px;
  font-size: 16.5px;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
  margin-top: 48px;
  padding-top: 24px;
  border-top: 1px solid var(--border-soft);
  font-size: 15px;
  color: var(--silver-3);
}

.links a:hover {
  color: var(--white);
}

.foot {
  padding-bottom: 32px;
  font-family: var(--font-cond);
  font-size: 12.5px;
  letter-spacing: 1px;
  color: var(--silver-4);
}
</style>
