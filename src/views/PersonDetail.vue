<template>
  <div class="content-page person-detail-page">
    <header class="page-hero narrow">
      <p class="eyebrow">{{ t(person.displayRole) }}</p>
      <h1>{{ t(person.name) }}</h1>
      <p v-if="person.fictional">{{ t("Fictional profile for layout preview. The name, generated portrait, and research interests will be replaced with confirmed information.") }}</p>
      <p v-else-if="person.placeholder">{{ t("Profile details will be added once the information is provided.") }}</p>
      <nav class="section-index" :aria-label="t('Profile navigation')"><RouterLink to="/people">{{ t("All members") }}</RouterLink></nav>
    </header>
    <section class="section person-profile-content">
      <PeopleCard v-if="!person.placeholder || person.fictional" :person="person" />
      <div v-else class="details-copy"><p>{{ t("Biography, research interests, and a personal homepage are awaiting confirmation.") }}</p></div>
      <div v-if="person.interests?.length" class="person-profile-section">
        <div class="directory-heading"><h2>{{ t("Research Interests") }}</h2></div>
        <div class="tag-row"><span v-for="interest in person.interests" :key="interest">{{ t(interest) }}</span></div>
      </div>
      <div v-if="relatedAwards.length" id="awards" class="person-profile-section">
        <div class="directory-heading"><h2>{{ t("Honors and Awards") }}</h2></div>
        <div class="details-copy">
          <ul class="person-awards-list">
            <li v-for="award in relatedAwards" :key="award.id">
              <h3><RouterLink :to="`/news/${award.newsId}#${award.id}`">{{ t(award.title) }}</RouterLink> · <time :datetime="award.date">{{ t(award.date) }}</time></h3>
              <p>{{ t(award.description) }}</p>
              <RouterLink :to="`/news/${award.newsId}#${award.id}`">{{ t("Related news") }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>
      <div v-if="relatedPapers.length" class="person-profile-section">
        <div class="directory-heading"><h2>{{ t("Publications") }}</h2></div>
        <div class="details-copy">
          <ul>
            <li v-for="paper in relatedPapers" :key="paper.id">
              <RouterLink :to="'/publications/' + paper.id">{{ t(paper.title) }}</RouterLink>
              <span v-if="paper.status" class="paper-status"> · {{ t(paper.status) }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { t } from '../i18n'
import { computed } from 'vue'
import RouterLink from '../components/LocaleLink.vue'
import PeopleCard from '../components/PeopleCard.vue'
import { publications } from '../data/publications'
import { awards } from '../data/awards'
const props = defineProps({ person: { type: Object, required: true } })
const relatedPapers = computed(() => publications.filter(paper => props.person.relatedPublicationIds?.includes(paper.id)))
const relatedAwards = computed(() => awards.filter(award => award.memberIds.includes(props.person.id)))
</script>

<style scoped>
.person-awards-list > li + li { margin-top: 24px; }
</style>
