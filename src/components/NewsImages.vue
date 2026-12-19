<template>
  <div v-if="illustratedAwards.length" class="news-images">
    <RouterLink v-for="award in illustratedAwards" :key="award.id" :to="`${newsPath(item)}#${award.id}`"
      class="news-image-link" :aria-label="t('View award details: {title}', { title: t(award.projectName || award.category) })">
      <img :src="imageSrc(award.certificate.src)" :alt="t(award.certificate.alt)"
        :width="award.certificate.width" :height="award.certificate.height" loading="lazy" decoding="async" />
      <span>{{ t(award.title) }} <span aria-hidden="true">↗</span></span>
    </RouterLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { t } from '../i18n'
import RouterLink from './LocaleLink.vue'
import { awards } from '../data/awards'
import { newsPath } from '../utils/newsDisplay'
const props = defineProps({ item: { type: Object, required: true } })
const illustratedAwards = computed(() => awards.filter(award => props.item.article?.awardIds.includes(award.id) && award.certificate))
const imageSrc = src => `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`
</script>

<style scoped>
.news-images { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; width: min(100%, 520px); margin-top: 18px; }
.news-image-link { display: block; min-width: 0; overflow: hidden; border: 1px solid #d8e0e7; border-radius: 5px; background: #fff; color: #31566d; text-decoration: none; }
.news-image-link img { display: block; width: 100%; height: auto; aspect-ratio: 8 / 5; object-fit: contain; background: #f5f3f5; }
.news-image-link:only-child { grid-column: 1 / -1; width: min(100%, 253px); }
.news-image-link:only-child img { aspect-ratio: auto; }
.news-image-link > span { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 9px 11px; font-size: 12px; line-height: 1.6; font-weight: 600; }
.news-image-link:hover { border-color: #8aa8ba; }
.news-image-link:hover > span { color: #195f8f; text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 480px) { .news-images { gap: 10px; } .news-image-link > span { padding: 8px; font-size: 11px; } }
</style>
