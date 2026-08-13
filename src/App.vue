<script setup>
import { copy, useDocumentMeta } from './lang.js';
import AtmosphereFx from './components/AtmosphereFx.vue';
import SiteNav from './components/SiteNav.vue';
import HeroSection from './components/HeroSection.vue';
import ProblemSection from './components/ProblemSection.vue';
import HowItWorks from './components/HowItWorks.vue';
import DifferentialsSection from './components/DifferentialsSection.vue';
import AudienceSection from './components/AudienceSection.vue';
import MarketplaceSection from './components/MarketplaceSection.vue';
import PlansSection from './components/PlansSection.vue';
import FaqSection from './components/FaqSection.vue';
import FinalCta from './components/FinalCta.vue';
import SiteFooter from './components/SiteFooter.vue';

useDocumentMeta(() => copy.value.meta);
</script>

<template>
  <AtmosphereFx />
  <SiteNav />

  <main class="page">
    <HeroSection />
    <ProblemSection />
    <HowItWorks />
    <DifferentialsSection />
    <AudienceSection />
    <MarketplaceSection />
    <PlansSection />
    <FaqSection />
    <FinalCta />
  </main>

  <SiteFooter />
</template>

<style scoped>
.page {
  position: relative;
  z-index: 2;
}
</style>
