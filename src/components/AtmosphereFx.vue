<script setup>
import { onMounted, ref } from 'vue';

const embers = ref([]);

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const list = [];
  for (let i = 0; i < 16; i++) {
    const duration = 7 + Math.random() * 9;
    const scale = 0.6 + Math.random() * 1.4;
    list.push({
      id: i,
      left: `${Math.random() * 100}%`,
      drift: `${Math.random() * 90 - 45}px`,
      duration: `${duration}s`,
      delay: `${Math.random() * duration}s`,
      size: `${(3 * scale).toFixed(1)}px`,
    });
  }
  embers.value = list;
});
</script>

<template>
  <div class="atmosphere" aria-hidden="true">
    <div class="glow"></div>
    <div class="grain"></div>
    <span
      v-for="e in embers"
      :key="e.id"
      class="ember"
      :style="{
        left: e.left,
        width: e.size,
        height: e.size,
        animationDuration: e.duration,
        animationDelay: e.delay,
        '--drift': e.drift,
      }"
    ></span>
  </div>
</template>

<style scoped>
.atmosphere {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.glow {
  position: absolute;
  left: 50%;
  top: -220px;
  transform: translateX(-50%);
  width: min(1200px, 130vw);
  height: 720px;
  background: radial-gradient(
    ellipse at center,
    rgba(209, 26, 26, 0.2) 0%,
    rgba(209, 26, 26, 0.06) 42%,
    transparent 70%
  );
  filter: blur(40px);
}

.grain {
  position: absolute;
  inset: -50%;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.ember {
  position: absolute;
  bottom: -12px;
  background: var(--red-1);
  border-radius: 50%;
  box-shadow: 0 0 6px 1px rgba(255, 68, 56, 0.75);
  animation-name: rise;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  opacity: 0;
}

@keyframes rise {
  0% {
    transform: translate3d(0, 0, 0);
    opacity: 0;
  }
  12% {
    opacity: 0.85;
  }
  88% {
    opacity: 0.35;
  }
  100% {
    transform: translate3d(var(--drift), -100vh, 0);
    opacity: 0;
  }
}
</style>
