<script setup>
import {computed} from 'vue'
import zh from '../copy/zh.js'
import zhHant from '../copy/zh-hant.js'
import en from '../copy/en.js'
import ja from '../copy/ja.js'
import ko from '../copy/ko.js'
import de from '../copy/de.js'
import fr from '../copy/fr.js'
import ru from '../copy/ru.js'

const props = defineProps({
  lang: {type: String, default: 'zh'},
})

const copies = {
  zh,
  'zh-hant': zhHant,
  en,
  ja,
  ko,
  de,
  fr,
  ru,
}
const c = computed(() => copies[props.lang] || copies.zh)
const ext = href => /^https?:\/\//.test(href || '')
const extAttrs = href => (ext(href) ? {target: '_blank', rel: 'noopener noreferrer'} : {})
</script>

<template>
  <div class="home-zh">
    <!-- Hero -->
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">{{ c.hero.eyebrow }}</p>
          <h1 class="hero-title">
            <span v-for="line in c.hero.titleLines" :key="line" class="hero-title-line">{{ line }}</span>
          </h1>
          <p class="hero-sub">{{ c.hero.subtitle }}</p>
          <div class="hero-actions">
            <a class="btn primary" :href="c.hero.primary.href" v-bind="extAttrs(c.hero.primary.href)">
              {{ c.hero.primary.label }}
            </a>
            <a class="btn ghost" :href="c.hero.secondary.href">{{ c.hero.secondary.label }}</a>
          </div>
          <ul class="trust-line" aria-label="产品要点">
            <li v-for="item in c.hero.trust" :key="item">{{ item }}</li>
          </ul>
        </div>

        <div class="hero-visual" aria-hidden="true">
          <div class="preview-shell">
            <div class="preview-window">
              <div class="pv-titlebar">
                <span class="pv-dots"><i></i><i></i><i></i></span>
                <span class="pv-window-title">{{ c.hero.preview.title }}</span>
              </div>
              <div class="pv-topbar">
                <span class="pv-brand">ayiyoyoyo</span>
                <span class="pv-search">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>
                  {{ c.hero.preview.search }}
                </span>
                <span class="pv-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 4v16"/><path d="m4 8 4-4 4 4"/><path d="M16 20V4"/><path d="m12 16 4 4 4-4"/></svg>
                </span>
                <span class="pv-ic">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 11A8 8 0 0 0 6.3 6.3L4 8"/><path d="M4 4v4h4"/><path d="M4 13a8 8 0 0 0 13.7 4.7L20 16"/><path d="M20 20v-4h-4"/></svg>
                </span>
                <span class="pv-add">{{ c.hero.preview.add }}</span>
              </div>
              <div class="pv-cats">
                <span v-for="(cat, i) in c.hero.preview.categories" :key="cat" class="pv-cat" :class="{on: i === 0}">
                  {{ cat }}
                </span>
              </div>
              <div class="pv-grid">
                <span v-for="app in c.hero.preview.apps" :key="app.name" class="pv-app">
                  <img :src="app.icon" :alt="''" loading="lazy" />
                  <span>{{ app.name }}</span>
                </span>
              </div>
              <div class="pv-status">
                <span>{{ c.hero.preview.footer }}</span>
                <span>{{ c.hero.preview.status }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why -->
    <section class="section" id="why">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">{{ c.why.eyebrow }}</p>
          <h2>{{ c.why.title }}</h2>
          <p>{{ c.why.subtitle }}</p>
        </header>
        <div class="why-grid">
          <article v-for="card in c.why.cards" :key="card.title" class="info-card">
            <span class="card-tag">{{ card.tag }}</span>
            <h3>{{ card.title }}</h3>
            <p>{{ card.body }}</p>
            <div v-if="card.status" class="card-status">
              <span class="status-pill amber">{{ card.status }}</span>
              <span class="status-note">{{ card.statusNote }}</span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Two paths -->
    <section class="section section-alt" id="paths">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">{{ c.paths.eyebrow }}</p>
          <h2>{{ c.paths.title }}</h2>
          <p>{{ c.paths.subtitle }}</p>
        </header>
        <div class="paths-grid">
          <article v-for="path in c.paths.items" :key="path.title" class="path-card">
            <span class="status-pill" :class="path.tone">{{ path.status }}</span>
            <h3>{{ path.title }}</h3>
            <template v-if="path.steps">
              <ol class="path-steps">
                <li v-for="step in path.steps" :key="step">{{ step }}</li>
              </ol>
            </template>
            <template v-else>
              <p class="prompt-box">{{ path.prompt }}</p>
              <p class="flow-line">{{ path.flow.join(' → ') }}</p>
              <p class="path-note">{{ path.note }}</p>
            </template>
            <a v-if="path.action" class="text-link" :href="path.action.href">{{ path.action.label }}</a>
          </article>
        </div>
      </div>
    </section>

    <!-- Use cases -->
    <section class="section" id="usecases">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">{{ c.usecases.eyebrow }}</p>
          <h2>{{ c.usecases.title }}</h2>
          <p>{{ c.usecases.subtitle }}</p>
        </header>
        <div class="usecase-grid">
          <article v-for="(item, i) in c.usecases.items" :key="item.title" class="usecase-card">
            <div class="usecase-top">
              <span class="usecase-index">{{ String(i + 1).padStart(2, '0') }}</span>
              <span v-if="item.experimental" class="status-pill muted">实验性</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Compare -->
    <section class="section section-alt" id="compare">
      <div class="container compare-container">
        <header class="section-head">
          <p class="eyebrow">{{ c.compare.eyebrow }}</p>
          <h2>{{ c.compare.title }}</h2>
          <p>{{ c.compare.subtitle }}</p>
        </header>
        <div class="compare-table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th>你的需求</th>
                <th>更合适的选择</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in c.compare.rows" :key="row.need">
                <td>{{ row.need }}</td>
                <td :class="{ours: row.ours}">
                  <span v-if="row.ours" class="fit-ours">✓ {{ row.fit }}</span>
                  <template v-else>{{ row.fit }}</template>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="compare-note">{{ c.compare.note }}</p>
        <a v-if="c.compare.link" class="text-link" :href="c.compare.link.href">{{ c.compare.link.label }}</a>
      </div>
    </section>

    <!-- Download -->
    <section class="section" id="download">
      <div class="container">
        <header class="section-head">
          <p class="eyebrow">{{ c.download.eyebrow }}</p>
          <h2>{{ c.download.title }}</h2>
          <p>{{ c.download.subtitle }}</p>
        </header>
        <div class="download-grid">
          <article v-for="p in c.download.platforms" :key="p.name" class="download-card">
            <h3>{{ p.name }}</h3>
            <code>{{ p.format }}</code>
            <p>{{ p.note }}</p>
          </article>
        </div>
        <div class="download-actions">
          <a class="btn primary" :href="c.download.primary.href" v-bind="extAttrs(c.download.primary.href)">
            {{ c.download.primary.label }}
          </a>
          <a class="btn ghost" :href="c.download.secondary.href">{{ c.download.secondary.label }}</a>
        </div>
        <p class="download-note">{{ c.download.note }}</p>
        <a v-if="c.download.detail" class="text-link" :href="c.download.detail.href">{{ c.download.detail.label }}</a>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section section-alt" id="faq">
      <div class="container faq-container">
        <header class="section-head">
          <p class="eyebrow">{{ c.faq.eyebrow }}</p>
          <h2>{{ c.faq.title }}</h2>
        </header>
        <div class="faq-list">
          <details v-for="item in c.faq.items" :key="item.q" class="faq-item">
            <summary>{{ item.q }}</summary>
            <p>{{ item.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- Closing -->
    <section class="closing">
      <div class="container">
        <div class="closing-box">
          <h2>{{ c.closing.title }}</h2>
          <div class="closing-actions">
            <a class="btn primary light" :href="c.closing.primary.href" v-bind="extAttrs(c.closing.primary.href)">
              {{ c.closing.primary.label }}
            </a>
            <a class="btn ghost light" :href="c.closing.secondary.href">{{ c.closing.secondary.label }}</a>
          </div>
          <div class="closing-links">
            <a v-for="link in c.closing.links" :key="link.label" :href="link.href" v-bind="extAttrs(link.href)">
              {{ link.label }}
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-zh {
  --home-max: 1120px;
  --home-border: var(--vp-c-divider);
  --home-soft: var(--vp-c-bg-soft);
  --home-brand: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
  overflow: hidden;
}

.container {
  width: 100%;
  max-width: var(--home-max);
  margin: 0 auto;
  padding: 0 24px;
}

.home-zh section {
  scroll-margin-top: 72px;
}

/* Hero */
.hero {
  position: relative;
  padding: 64px 0 56px;
  background:
    radial-gradient(60% 80% at 78% 8%, rgba(100, 108, 255, 0.16), transparent 62%),
    radial-gradient(42% 62% at 10% 80%, rgba(65, 209, 255, 0.1), transparent 65%);
  border-bottom: 1px solid var(--home-border);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.02fr) minmax(0, 0.98fr);
  gap: 44px;
  align-items: center;
}

.eyebrow {
  margin: 0 0 14px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: var(--home-brand);
}

.hero-title {
  margin: 0;
  max-width: 620px;
  font-size: clamp(28px, 3.5vw, 46px);
  line-height: 1.18;
  letter-spacing: -0.02em;
  font-weight: 800;
  color: var(--vp-c-text-1);
}

.hero-title-line {
  display: block;
}

.hero-sub {
  margin: 20px 0 0;
  max-width: 560px;
  font-size: 17px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.hero-actions,
.download-actions,
.closing-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 44px;
  padding: 0 20px;
  border-radius: 10px;
  border: 1px solid transparent;
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  text-decoration: none;
  transition: border-color 0.2s, background-color 0.2s, color 0.2s, transform 0.2s;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn.primary {
  color: #fff;
  background: var(--vp-c-brand-1);
  box-shadow: 0 8px 20px rgba(100, 108, 255, 0.22);
}

.btn.primary:hover {
  background: var(--vp-c-brand-2);
}

.btn.ghost {
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border-color: var(--home-border);
}

.btn.ghost:hover {
  border-color: var(--home-brand);
  color: var(--home-brand);
}

.trust-line {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 16px;
  margin: 26px 0 0;
  padding: 0;
  list-style: none;
  font-size: 13px;
  color: var(--vp-c-text-3);
}

.trust-line li {
  position: relative;
  padding-left: 13px;
}

.trust-line li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.55em;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--home-brand);
  opacity: 0.75;
}

/* Product preview */
.hero-visual {
  min-width: 0;
}

.preview-shell {
  padding: 18px;
  border-radius: 22px;
  background: linear-gradient(145deg, rgba(100, 108, 255, 0.16), rgba(65, 209, 255, 0.08));
  border: 1px solid var(--home-border);
}

.preview-window {
  overflow: hidden;
  border-radius: 12px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 18px 45px rgba(0, 0, 0, 0.16);
}

.pv-titlebar {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 30px;
  padding: 0 12px;
  background: var(--vp-c-bg-soft);
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 10px;
  color: var(--vp-c-text-3);
}

.pv-dots {
  display: inline-flex;
  gap: 4px;
}

.pv-dots i {
  display: block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--vp-c-text-3);
  opacity: 0.35;
}

.pv-window-title {
  opacity: 0.75;
}

.pv-topbar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 11px 8px;
}

.pv-brand {
  font-size: 10px;
  font-weight: 700;
  color: var(--home-brand);
  white-space: nowrap;
}

.pv-search {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 5px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-3);
  font-size: 9px;
  white-space: nowrap;
}

.pv-search svg {
  width: 10px;
  height: 10px;
  flex: none;
}

.pv-ic {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  color: var(--vp-c-text-3);
  flex: none;
}

.pv-ic svg {
  width: 12px;
  height: 12px;
}

.pv-add {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 7px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 5px;
  color: var(--vp-c-text-2);
  font-size: 9px;
  white-space: nowrap;
  flex: none;
}

.pv-cats {
  display: flex;
  gap: 5px;
  padding: 0 11px 8px;
  overflow: hidden;
  border-bottom: 1px solid var(--vp-c-divider);
  white-space: nowrap;
}

.pv-cat {
  display: inline-flex;
  align-items: center;
  height: 19px;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-3);
  font-size: 8.5px;
  flex: none;
}

.pv-cat.on {
  background: var(--vp-c-brand-soft);
  color: var(--home-brand);
  font-weight: 600;
}

.pv-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 3px 4px;
  padding: 9px 8px 5px;
}

.pv-app {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 0;
  padding: 6px 2px 4px;
  border-radius: 6px;
  color: var(--vp-c-text-2);
  font-size: 8px;
  line-height: 1.2;
  text-align: center;
}

.pv-app img {
  display: block;
  width: 30px;
  height: 30px;
  object-fit: contain;
  border-radius: 22.37%;
}

.pv-app span {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pv-status {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 0 11px 9px;
  color: var(--vp-c-text-3);
  font-size: 8px;
}

/* Sections */
.section {
  padding: 66px 0;
}

.section-alt {
  background: var(--home-soft);
  border-top: 1px solid var(--home-border);
  border-bottom: 1px solid var(--home-border);
}

.section-head {
  max-width: 680px;
  margin-bottom: 30px;
}

.section-head h2 {
  margin: 0;
  font-size: clamp(26px, 3vw, 34px);
  line-height: 1.25;
  letter-spacing: -0.015em;
  font-weight: 750;
  color: var(--vp-c-text-1);
}

.section-head p:not(.eyebrow) {
  margin: 12px 0 0;
  font-size: 15px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.eyebrow {
  margin: 0 0 10px;
}

/* Why */
.why-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.info-card,
.path-card,
.usecase-card,
.download-card {
  border: 1px solid var(--home-border);
  border-radius: 14px;
  background: var(--vp-c-bg);
  padding: 22px;
}

.info-card h3,
.path-card h3,
.usecase-card h3,
.download-card h3 {
  margin: 0 0 9px;
  font-size: 17px;
  line-height: 1.4;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.info-card p,
.path-card p,
.usecase-card p,
.download-card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.card-tag {
  display: inline-flex;
  margin-bottom: 12px;
  padding: 3px 8px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--home-brand);
  font-size: 11px;
  font-weight: 600;
}

.card-status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 14px;
}

.status-pill {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
}

.status-pill.green {
  background: rgba(34, 197, 94, 0.12);
  color: #15803d;
}

.dark .status-pill.green {
  color: #86efac;
}

.status-pill.amber {
  background: rgba(245, 158, 11, 0.14);
  color: #b45309;
}

.dark .status-pill.amber {
  color: #fcd34d;
}

.status-pill.muted {
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
}

.status-note {
  font-size: 12px;
  color: var(--vp-c-text-3);
}

/* Paths */
.paths-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.path-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.path-card h3 {
  margin-top: 14px;
  font-size: 20px;
}

.path-steps {
  margin: 8px 0 0;
  padding-left: 20px;
  color: var(--vp-c-text-2);
  font-size: 14px;
  line-height: 1.9;
}

.path-steps li::marker {
  color: var(--home-brand);
  font-weight: 600;
}

.text-link {
  display: inline-flex;
  margin-top: 14px;
  color: var(--home-brand);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.text-link:hover {
  text-decoration: underline;
}

.prompt-box {
  margin-top: 12px !important;
  padding: 11px 13px;
  border-radius: 9px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--home-border);
  color: var(--vp-c-text-1) !important;
  font-family: var(--vp-font-family-mono);
  font-size: 12.5px !important;
  line-height: 1.65 !important;
}

.flow-line {
  margin-top: 12px !important;
  color: var(--home-brand) !important;
  font-size: 12.5px !important;
  font-weight: 600;
  line-height: 1.6 !important;
}

.path-note {
  margin-top: 8px !important;
  color: var(--vp-c-text-3) !important;
  font-size: 12.5px !important;
}

/* Use cases */
.usecase-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.usecase-card {
  padding: 20px;
}

.usecase-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 22px;
  margin-bottom: 12px;
}

.usecase-index {
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 600;
  color: var(--home-brand);
  opacity: 0.8;
}

/* Compare */
.compare-container {
  max-width: 900px;
}

.compare-table-wrap {
  overflow-x: auto;
  border: 1px solid var(--home-border);
  border-radius: 14px;
  background: var(--vp-c-bg);
}

.compare-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
  line-height: 1.6;
}

.compare-table th,
.compare-table td {
  padding: 13px 18px;
  text-align: left;
  border-bottom: 1px solid var(--home-border);
  vertical-align: top;
}

.compare-table tr:last-child td {
  border-bottom: none;
}

.compare-table th {
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-3);
  background: var(--vp-c-bg-soft);
}

.compare-table td:first-child {
  color: var(--vp-c-text-2);
}

.compare-table td.ours {
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.fit-ours {
  color: var(--home-brand);
}

.compare-note {
  margin: 12px 0 0;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

/* Download */
.download-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.download-card code {
  display: inline-block;
  margin: 2px 0 8px;
  padding: 3px 8px;
  border-radius: 6px;
  background: var(--vp-c-bg-soft);
  color: var(--home-brand);
  font-size: 12px;
}

.download-actions {
  margin-top: 24px;
}

.download-note {
  margin: 12px 0 0;
  color: var(--vp-c-text-3);
  font-size: 12.5px;
  line-height: 1.7;
}

/* FAQ */
.faq-container {
  max-width: 900px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.faq-item {
  border: 1px solid var(--home-border);
  border-radius: 10px;
  background: var(--vp-c-bg);
  padding: 0 16px;
}

.faq-item summary {
  position: relative;
  padding: 14px 24px 14px 0;
  cursor: pointer;
  list-style: none;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item summary::after {
  content: '+';
  position: absolute;
  right: 2px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--vp-c-text-3);
  font-size: 18px;
  font-weight: 400;
}

.faq-item[open] summary::after {
  content: '−';
}

.faq-item p {
  margin: 0;
  padding: 0 0 15px;
  color: var(--vp-c-text-2);
  font-size: 13.5px;
  line-height: 1.75;
}

/* Closing */
.closing {
  padding: 34px 0 60px;
}

.closing-box {
  padding: 42px 30px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: linear-gradient(120deg, #3340b8, #4f5be8 52%, #2568c9);
  color: #fff;
  text-align: center;
}

.closing-box h2 {
  margin: 0 auto;
  max-width: 580px;
  font-size: clamp(22px, 3vw, 34px);
  line-height: 1.3;
  font-weight: 750;
}

.closing-actions {
  justify-content: center;
}

.btn.primary.light {
  background: #fff;
  color: #2636a8;
  box-shadow: none;
}

.btn.primary.light:hover {
  background: #eef0ff;
}

.btn.ghost.light {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.35);
}

.btn.ghost.light:hover {
  background: rgba(255, 255, 255, 0.16);
  border-color: rgba(255, 255, 255, 0.6);
  color: #fff;
}

.closing-links {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px 20px;
  margin-top: 24px;
  font-size: 12.5px;
}

.closing-links a {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
}

.closing-links a:hover {
  color: #fff;
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 960px) {
  .hero {
    padding: 48px 0 42px;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .hero-copy {
    max-width: 720px;
  }

  .hero-visual {
    max-width: 560px;
  }

  .section {
    padding: 52px 0;
  }

  .why-grid,
  .usecase-grid,
  .download-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .container {
    padding: 0 16px;
  }

  .hero {
    padding: 34px 0 32px;
  }

  .hero-sub {
    font-size: 15px;
  }

  .btn {
    height: 42px;
    padding: 0 16px;
    font-size: 14px;
  }

  .section {
    padding: 42px 0;
  }

  .why-grid,
  .paths-grid,
  .usecase-grid,
  .download-grid {
    grid-template-columns: 1fr;
  }

  .pv-app img {
    width: 28px;
    height: 28px;
  }

  .compare-table th,
  .compare-table td {
    padding: 11px 12px;
    font-size: 13px;
  }

  .closing {
    padding: 18px 0 46px;
  }

  .closing-box {
    padding: 30px 18px;
    border-radius: 16px;
  }
}
</style>
