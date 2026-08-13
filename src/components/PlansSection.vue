<script setup>
import { copy } from '../lang.js';
</script>

<template>
  <section id="planos" class="section rule-top plans">
    <div class="wrap">
      <p class="kicker">{{ copy.plans.kicker }}</p>

      <div class="head">
        <h2 class="section-title">{{ copy.plans.title }}</h2>
        <span class="badge">{{ copy.plans.badge }}</span>
      </div>

      <p class="section-sub">{{ copy.plans.subtitle }}</p>

      <div class="table-scroll">
        <table>
          <caption class="sr-only">{{ copy.plans.title }}</caption>
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">
                <span class="plan-name">{{ copy.plans.freeName }}</span>
                <span class="plan-tag">{{ copy.plans.freeTag }}</span>
              </th>
              <th scope="col" class="pro-col">
                <span class="plan-name">{{ copy.plans.proName }}</span>
                <span class="plan-tag">{{ copy.plans.proTag }}</span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(row, i) in copy.plans.rows" :key="i">
              <th scope="row">{{ row.label }}</th>
              <td>
                <template v-if="row.free === true">
                  <span class="yes" :title="copy.plans.yes">✓</span>
                </template>
                <template v-else-if="row.free === false">
                  <span class="no" :title="copy.plans.no">—</span>
                </template>
                <template v-else>
                  <span class="txt">{{ row.free }}</span>
                </template>
              </td>
              <td class="pro-col">
                <template v-if="row.pro === true">
                  <span class="yes" :title="copy.plans.yes">✓</span>
                </template>
                <template v-else-if="row.pro === false">
                  <span class="no" :title="copy.plans.no">—</span>
                </template>
                <template v-else>
                  <span class="txt">{{ row.pro }}</span>
                </template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="footnote">{{ copy.plans.footnote }}</p>
    </div>
  </section>
</template>

<style scoped>
.plans {
  background: linear-gradient(180deg, rgba(17, 17, 20, 0.55) 0%, transparent 100%);
}

.head {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  flex-wrap: wrap;
}

.badge {
  font-family: var(--font-cond);
  font-weight: 700;
  font-size: 12px;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  color: #e0b040;
  background: rgba(212, 149, 42, 0.12);
  border: 1px solid rgba(212, 149, 42, 0.4);
  border-radius: 999px;
  padding: 6px 14px;
  margin-top: 8px;
  white-space: nowrap;
}

.table-scroll {
  margin-top: 36px;
  overflow-x: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--panel);
}

table {
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
}

thead th {
  padding: 22px 18px 18px;
  text-align: center;
  vertical-align: top;
  border-bottom: 1px solid var(--border);
}

thead th:first-child {
  width: 48%;
}

.plan-name {
  display: block;
  font-family: var(--font-cond);
  font-weight: 800;
  font-size: 24px;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--white);
}

.pro-col .plan-name {
  color: var(--red-1);
}

.plan-tag {
  display: block;
  font-size: 12.5px;
  color: var(--silver-4);
  font-weight: 500;
  margin-top: 2px;
}

tbody th {
  text-align: left;
  font-weight: 500;
  font-size: 15.5px;
  color: var(--silver-2);
  padding: 15px 18px;
  border-bottom: 1px solid var(--border-soft);
}

tbody td {
  text-align: center;
  padding: 15px 18px;
  border-bottom: 1px solid var(--border-soft);
  font-size: 15px;
}

tbody tr:last-child th,
tbody tr:last-child td {
  border-bottom: none;
}

.pro-col {
  background: rgba(220, 38, 38, 0.045);
}

.yes {
  color: var(--green);
  font-weight: 700;
  font-size: 17px;
}

.no {
  color: var(--silver-4);
}

.txt {
  color: var(--silver-2);
  font-family: var(--font-cond);
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  font-size: 14px;
}

.footnote {
  margin-top: 18px;
  font-size: 13.5px;
  color: var(--silver-4);
  max-width: 70ch;
}
</style>
