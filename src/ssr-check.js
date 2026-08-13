/**
 * Smoke test: renderiza a landing e a página de suporte no Node para pegar
 * erro de runtime (propriedade inexistente, componente quebrado) sem browser.
 * Não faz parte do site publicado — rode com `node` sobre o build SSR.
 */
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import App from './App.vue';
import SupportPage from './SupportPage.vue';
import { setLang } from './lang.js';

export async function check() {
  const out = {};
  for (const locale of ['pt', 'en']) {
    setLang(locale);
    out[`home_${locale}`] = await renderToString(createSSRApp(App));
    out[`support_${locale}`] = await renderToString(createSSRApp(SupportPage));
  }
  return out;
}
