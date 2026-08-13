<script setup>
import { ref, useId } from 'vue';
import { copy, lang } from '../lang.js';

// O formulário aparece duas vezes na página (topo e rodapé) — id único por instância.
const fieldId = useId();

/**
 * Endpoint público da Edge Function do Supabase (mesma usada na página antiga).
 * Valida e grava server-side — nenhuma key exposta aqui.
 */
const ENDPOINT = 'https://vdrwihyshowqsljpaesq.supabase.co/functions/v1/waitlist-signup';

const email = ref('');
const hp = ref(''); // honeypot: humano nunca preenche
const state = ref('idle'); // idle | sending | done
const error = ref('');

async function submit() {
  if (state.value === 'sending') return;
  error.value = '';
  state.value = 'sending';

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value.trim(), locale: lang.value, hp: hp.value }),
    });

    if (res.ok) {
      state.value = 'done';
      return;
    }

    state.value = 'idle';
    error.value = res.status === 429 ? copy.value.waitlist.errorRate : copy.value.waitlist.errorInvalid;
  } catch (e) {
    state.value = 'idle';
    error.value = copy.value.waitlist.errorNetwork;
  }
}
</script>

<template>
  <div class="waitlist">
    <form v-if="state !== 'done'" class="form" novalidate @submit.prevent="submit">
      <label class="sr-only" :for="fieldId">{{ copy.waitlist.placeholder }}</label>
      <input
        :id="fieldId"
        v-model="email"
        type="email"
        required
        autocomplete="email"
        :placeholder="copy.waitlist.placeholder"
      />
      <input
        v-model="hp"
        class="hp"
        type="text"
        tabindex="-1"
        autocomplete="off"
        aria-hidden="true"
      />
      <button class="btn btn--primary" type="submit" :disabled="state === 'sending'">
        {{ state === 'sending' ? copy.waitlist.sending : copy.waitlist.button }}
      </button>
    </form>

    <p v-else class="success">
      <span class="check" aria-hidden="true">✓</span>
      <span>
        <strong>{{ copy.waitlist.successTitle }}</strong>
        {{ copy.waitlist.successText }}
      </span>
    </p>

    <p v-if="error" class="error" role="alert">{{ error }}</p>
    <p v-else-if="state !== 'done'" class="hint">{{ copy.waitlist.privacy }}</p>
  </div>
</template>

<style scoped>
.waitlist {
  width: 100%;
  max-width: 520px;
}

.form {
  display: flex;
  gap: 10px;
}

input[type='email'] {
  flex: 1;
  min-width: 0;
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  padding: 15px 16px;
  color: var(--silver-1);
  font-family: var(--font);
  font-size: 16px;
  outline: none;
  transition: border-color 0.18s ease;
}

input[type='email']::placeholder {
  color: var(--silver-4);
}

input[type='email']:focus {
  border-color: var(--red-2);
}

.hp {
  position: absolute !important;
  left: -9999px !important;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

button[disabled] {
  opacity: 0.6;
  cursor: progress;
}

.success {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: rgba(56, 161, 105, 0.1);
  border: 1px solid rgba(56, 161, 105, 0.45);
  border-radius: var(--radius-sm);
  padding: 16px 18px;
  color: var(--silver-1);
  font-size: 16px;
}

.success strong {
  color: #4cc07d;
  margin-right: 4px;
}

.check {
  flex: none;
  width: 22px;
  height: 22px;
  margin-top: 2px;
  border-radius: 50%;
  background: var(--green);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hint,
.error {
  margin-top: 12px;
  font-size: 13.5px;
  color: var(--silver-4);
}

.error {
  color: #f87171;
}

@media (max-width: 560px) {
  .form {
    flex-direction: column;
  }
}
</style>
