<script setup lang="ts">
import dayjs from 'dayjs'
import { withBase } from 'vitepress'
import { data as sections } from './work.data'

const works = sections
  .filter(section => section.hidden !== 'true')
  .flatMap(section => section.items)

function isImageIcon(icon?: string) {
  return !!icon && /^(?:https?:\/\/|\/|\.\/)|\.(?:png|jpe?g|webp|svg|avif)$/i.test(icon)
}

function formatReleased(released?: string) {
  return released ? dayjs(released).format('YYYY.MM') : ''
}

function iconSrc(icon?: string) {
  if (!icon)
    return ''
  if (/^(?:https?:\/\/|\/)/.test(icon))
    return icon
  return withBase(`/${icon.replace(/^\.\//, '')}`)
}
</script>

<template>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-2">
    <component
      :is="work.url ? 'a' : 'div'"
      v-for="work in works"
      :key="work.title"
      :href="work.url || undefined"
      :target="work.url ? '_blank' : undefined"
      :rel="work.url ? 'noreferrer' : undefined"
      class="works-card group no-icon"
      :title="work.description"
    >
      <img
        v-if="isImageIcon(work.icon)"
        :src="iconSrc(work.icon)"
        alt=""
        class="w-14 h-14 rounded-lg object-contain"
        loading="lazy"
      >
      <div v-else class="works-emoji">
        {{ work.icon }}
      </div>

      <div class="works-title-row mt-3">
        <span class="works-title font-semibold">
          {{ work.title }}
        </span>
        <span
          v-if="work.released"
          class="works-released"
        >
          {{ formatReleased(work.released) }}
        </span>
      </div>

      <div class="text-[var(--vp-c-text-2)] text-xs mt-1">
        {{ work.objective }}
      </div>
    </component>
  </div>
</template>

<style scoped>
.works-card {
  padding: 1rem;
  border-radius: 0.5rem;
  border: 0.5px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-alt);
  transition: border-color 0.15s ease;
  -webkit-tap-highlight-color: transparent;
}

/* カード全体をリンクにしたので、既定のリンク色・下線を打ち消す */
.vp-doc a.works-card {
  display: block;
  color: inherit;
  font-weight: inherit;
  text-decoration: none;
}

.vp-doc a.works-card:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

@media (hover: hover) {
  .works-card:hover {
    border-color: var(--vp-c-brand-1);
  }

  .works-card:hover .works-title {
    color: var(--vp-c-brand-1);
  }
}

/* 絵文字アイコンは画像（56px）と同じ枠・見た目の大きさに揃える */
.works-emoji {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  font-size: 3.5rem;
  line-height: 1;
}

/* 日付は行の流れから外して右端に置き、タイトルの折り返し幅を奪わないようにする */
.works-title-row {
  position: relative;
}

.works-released {
  position: absolute;
  top: 0;
  right: 0;
  left: auto;
  padding-left: 6px;
  background: var(--vp-c-bg-alt);
  font-size: 0.75rem;
  font-weight: 400;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
}

.works-card:hover .works-released,
.works-card:focus-within .works-released {
  opacity: 1;
}

.works-title {
  transition: color 0.15s ease;
}

a.works-card {
  cursor: pointer;
}
</style>
