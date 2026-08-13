import { computed, ref, watch } from 'vue';
import { dictionaries } from './copy.js';

const STORAGE_KEY = 'ironlynk_lang';

const isBrowser = typeof window !== 'undefined';

function detect() {
  if (!isBrowser) return 'pt';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch (e) {
    /* localStorage bloqueado (modo privado) — segue no detectado */
  }
  const nav = (navigator.language || 'pt').toLowerCase();
  return nav.startsWith('en') ? 'en' : 'pt';
}

export const lang = ref(detect());
export const copy = computed(() => dictionaries[lang.value]);

export function setLang(next) {
  if (next !== 'pt' && next !== 'en') return;
  lang.value = next;
}

function setMeta(name, value) {
  const el = document.querySelector(`meta[name="${name}"]`);
  if (el) el.setAttribute('content', value);
}

watch(
  lang,
  (value) => {
    if (!isBrowser) return;
    document.documentElement.lang = value === 'en' ? 'en' : 'pt-BR';
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch (e) {
      /* ignora */
    }
  },
  { immediate: true },
);

/** Troca title/description da página conforme o idioma. */
export function useDocumentMeta(getMeta) {
  watch(
    () => getMeta(),
    (meta) => {
      if (!meta || !isBrowser) return;
      document.title = meta.title;
      setMeta('description', meta.description);
    },
    { immediate: true },
  );
}
