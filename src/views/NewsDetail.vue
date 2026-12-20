<template>
  <article class="content-page news-detail-page">
    <header class="page-hero narrow">
      <p class="eyebrow">{{ t(item.tag) }} <span aria-hidden="true">·</span> <time :datetime="item.date">{{ t(item.date) }}</time></p>
      <h1>{{ t(item.title) }}</h1>
      <p>{{ t(item.description) }}</p>
      <nav class="section-index" :aria-label="t('Article sections')">
        <RouterLink v-for="award in articleAwards" :key="award.id" :to="`${articlePath}#${award.id}`">{{ t(award.projectName || award.category) }}</RouterLink>
        <RouterLink to="/news">{{ t('← Back to News') }}</RouterLink>
      </nav>
    </header>

    <div class="section news-article-body">
      <section v-for="award in articleAwards" :id="award.id" :key="award.id" class="award-report" :aria-labelledby="`${award.id}-title`">
        <div class="award-copy">
          <p class="award-kicker">{{ t(award.title) }}</p>
          <h2 :id="`${award.id}-title`">{{ t(award.projectName || award.category) }}</h2>
          <p v-if="award.projectSubtitle" class="award-subtitle">{{ t(award.projectSubtitle) }}</p>
          <div v-if="award.projectIntroduction" class="details-copy"><p>{{ t(award.projectIntroduction) }}</p></div>
          <dl class="award-facts">
            <div v-if="award.projectName && award.category"><dt>{{ t('Competition category') }}</dt><dd>{{ t(award.category) }}</dd></div>
            <div><dt>{{ t('Competition track') }}</dt><dd>{{ t(award.track) }}</dd></div>
            <div>
              <dt>{{ t('Team members') }}</dt>
              <dd><ul class="award-credits"><li v-for="member in award.teamMembers" :key="member.name">
                <RouterLink v-if="member.memberId" :to="`/people/${member.memberId}`">{{ creditName(member) }}</RouterLink>
                <span v-else>{{ creditName(member) }}</span>
              </li></ul></dd>
            </div>
            <div>
              <dt>{{ t(award.supervisors.length === 1 ? 'Supervisor' : 'Supervisors') }}</dt>
              <dd><ul class="award-credits"><li v-for="supervisor in award.supervisors" :key="supervisor.name">
                <RouterLink v-if="supervisor.memberId" :to="`/people/${supervisor.memberId}`">{{ creditName(supervisor) }}</RouterLink>
                <span v-else>{{ creditName(supervisor) }}</span>
              </li></ul></dd>
            </div>
          </dl>
        </div>
        <figure class="award-certificate">
          <img :src="imageSrc(award.certificate.src)" :alt="t(award.certificate.alt)"
            :width="award.certificate.width" :height="award.certificate.height" loading="lazy" decoding="async" />
          <figcaption>
            <span>{{ t(award.certificate.caption) }}</span>
            <ImageViewer :src="imageSrc(award.certificate.src)" :alt="t(award.certificate.alt)"
              :title="t(award.certificate.caption)" trigger-label="Enlarge certificate excerpt" open-label="Open certificate excerpt" />
          </figcaption>
        </figure>
      </section>
      <div class="news-article-closing details-copy">
        <p>{{ t(item.article.closing) }}</p>
        <RouterLink v-if="item.article.joinPath" class="text-link" :to="item.article.joinPath">{{ t('Join Us') }} <span aria-hidden="true">→</span></RouterLink>
      </div>
      <aside v-if="item.article.sources?.length" class="news-sources" :aria-label="t('Competition notices')">
        <span>{{ t('Competition notices') }}</span>
        <a v-for="source in item.article.sources" :key="source.url" :href="source.url" target="_blank" rel="noopener noreferrer">
          {{ t(source.label) }} <span aria-hidden="true">↗</span>
        </a>
      </aside>
      <nav class="archive-nav archive-nav--back" :aria-label="t('News navigation')">
        <RouterLink class="text-link" to="/news">{{ t('← Back to News') }}</RouterLink>
        <RouterLink class="text-link" to="/people">{{ t('All members') }}</RouterLink>
      </nav>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { t, isChinese } from '../i18n'
import RouterLink from '../components/LocaleLink.vue'
import ImageViewer from '../components/ImageViewer.vue'
import { awards } from '../data/awards'
const props = defineProps({ item: { type: Object, required: true } })
const articlePath = computed(() => `/news/${props.item.id}`)
const articleAwards = computed(() => props.item.article.awardIds.map(id => awards.find(award => award.id === id)))
const creditName = person => isChinese.value ? person.nativeName : person.name
const imageSrc = src => `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`
</script>

<style scoped>
.news-detail-page .page-hero h1 { max-width: 1000px; line-height: 1.3; word-break: keep-all; overflow-wrap: anywhere; text-wrap: balance; }
.news-detail-page .page-hero > p:not(.eyebrow) { max-width: 1000px; }
.news-detail-page .eyebrow { display: flex; align-items: baseline; gap: 12px; }
.news-article-body { padding-top: 42px; }
.award-report { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr); align-items: start; gap: 48px; padding-bottom: 42px; margin-bottom: 42px; border-bottom: 1px solid var(--color-line); }
.award-copy { min-width: 0; }
.award-kicker { margin: 0 0 12px; color: #886526; font-size: 13px; font-weight: 700; line-height: 1.7; }
.award-copy h2 { margin: 0 0 12px; color: var(--color-navy); font-size: 27px; line-height: 1.45; }
.award-subtitle { margin: 0 0 12px; color: #46657a; font-size: 16px; line-height: 1.8; }
.award-copy .details-copy { padding-bottom: 4px; }
.award-facts { display: grid; gap: 16px; margin: 20px 0 0; padding-top: 20px; border-top: 1px solid var(--color-line); }
.award-facts > div { display: grid; grid-template-columns: 126px minmax(0, 1fr); gap: 14px; }
.award-facts dt { color: #5e7282; font-size: 13px; line-height: 1.8; }
.award-facts dd { min-width: 0; margin: 0; font-size: 15px; line-height: 1.7; }
.award-credits { display: flex; flex-wrap: wrap; gap: 8px 16px; padding: 0; margin: 0; list-style: none; }
.award-credits a { color: var(--color-blue); text-underline-offset: 4px; text-decoration-thickness: 1px; }
.award-certificate { min-width: 0; margin: 0; }
.award-certificate > img { display: block; width: 100%; height: auto; border: 1px solid #d9dfe6; border-radius: 5px; }
.award-certificate figcaption { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-top: 12px; color: #647486; font-size: 12px; line-height: 1.7; }
.news-article-closing .text-link { display: inline-flex; align-items: center; gap: 8px; margin-top: 8px; }
.news-sources { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px 20px; margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--color-line); font-size: 14px; line-height: 1.7; color: var(--color-muted); }
.news-sources a { color: var(--color-blue); text-underline-offset: 4px; }
.news-article-closing { max-width: 880px; border-left: 3px solid #b89b62; padding: 4px 0 4px 22px; }
.news-article-closing p { margin: 0; }
.news-article-body .archive-nav { display: flex; flex-wrap: wrap; gap: 16px 30px; margin-top: 30px; }
:global(html[lang="zh-CN"]) .award-subtitle { font-size: var(--zh-support); }
:global(html[lang="zh-CN"]) .award-facts dd { font-size: var(--zh-support); }
:global(html[lang="zh-CN"]) .award-facts dt { font-size: var(--zh-meta); }
@media (max-width: 900px) {
  .award-report { grid-template-columns: minmax(0, 1fr); gap: 26px; }
  .award-certificate { width: min(100%, 680px); }
}
@media (max-width: 560px) {
  .award-copy h2 { font-size: 24px; }
  .news-sources > span { flex-basis: 100%; }
  .award-facts > div { grid-template-columns: 96px minmax(0, 1fr); gap: 12px; }
  .award-certificate figcaption { align-items: flex-start; flex-direction: column; }
  .award-report { margin-bottom: 32px; padding-bottom: 32px; }
}
</style>
