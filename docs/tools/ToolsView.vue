<script setup lang="ts">
import { withBase } from 'vitepress'
import { data as sections } from './tools.data'

function iconSrc(icon?: string) {
  if (!icon)
    return ''
  if (/^https?:\/\//.test(icon))
    return icon
  // Iconify short name, e.g. `logos:react`
  const iconify = icon.match(/^([\w-]+):([\w-]+)$/)
  if (iconify)
    return `https://api.iconify.design/${iconify[1]}/${iconify[2]}.svg`
  return withBase(`/${icon.replace(/^\.\//, '')}`)
}
</script>

<template>
  <div class="tools">
    <p class="tools-lead">
      使っているツール
    </p>
    <section
      v-for="section in sections"
      :key="section.title"
      class="tools-group"
    >
      <h2 class="tools-heading">
        {{ section.title }}
      </h2>
      <div class="tools-grid" :class="{ compact: section.compact === 'true' }">
        <a
          v-for="tool in section.items"
          :key="tool.title"
          :href="tool.url"
          target="_blank"
          rel="noopener noreferrer"
          class="tool-card"
          :title="tool.badge ? `${tool.title} — ${tool.badge}` : tool.title"
        >
          <img
            v-if="tool.icon"
            :src="iconSrc(tool.icon)"
            alt=""
            class="tool-icon"
            loading="lazy"
            referrerpolicy="no-referrer"
          >
          <span class="tool-name">{{ tool.title }}</span>
          <span v-if="tool.badge" class="tool-badge">{{ tool.badge }}</span>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tools-lead {
  margin: 0 0 1.75rem;
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.tools-group + .tools-group {
  margin-top: 2rem;
}

.tools-heading {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  margin: 0 0 0.75rem;
  padding-top: 0;
  border-top: 0;
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--vp-c-text-2);
}

.tools-heading::after {
  content: "";
  flex: 1;
  height: 1px;
  background: var(--vp-c-divider);
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(184px, 1fr));
  gap: 14px;
}

.tools-grid.compact {
  grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
  gap: 12px;
}

/* 狭い画面では2列を保つ */
@media (max-width: 560px) {
  .tools-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }

  .tools-grid.compact {
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
  }
}

.vp-doc a.tool-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 22px 14px 18px;
  border: 0.5px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
  color: inherit;
  font-weight: 400;
  text-align: center;
  text-decoration: none;
  transition: border-color 0.15s ease;
  -webkit-tap-highlight-color: transparent;
}

.vp-doc a.tool-card:hover {
  border-color: var(--vp-c-brand-1);
}

.vp-doc a.tool-card:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.tool-icon {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.compact .tool-icon {
  width: 38px;
  height: 38px;
}

.tool-name {
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1.4;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.compact .tool-name {
  font-size: 0.82rem;
}

.tool-badge {
  display: inline-flex;
  align-items: center;
  padding: 1px 9px;
  border: 0.5px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-default-soft);
  font-size: 0.67rem;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.compact .tool-badge {
  padding: 1px 8px;
  font-size: 0.62rem;
}
</style>
