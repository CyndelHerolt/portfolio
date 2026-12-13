<script setup lang="ts">
import { earlierCareer, education, experience } from '~~/content/profile'
import { formatPeriod } from '~/utils/localize'

const { t } = useI18n()
const { l, locale } = useLocalized()
const present = computed(() => t('resume.present'))
</script>

<template>
  <section class="section container" aria-labelledby="experience-title">
    <UiSectionHead index="04" title-id="experience-title" :title="t('home.experienceTitle')" />

    <ol role="list" class="timeline">
      <li v-for="item in experience" :key="item.start" v-reveal class="role grid">
        <p class="period">
          <span class="label">{{ l(item.contract) }}</span>
          <span class="dates">{{ formatPeriod(item.start, item.end, locale, present) }}</span>
        </p>
        <div class="what">
          <h3 class="title">{{ l(item.title) }}</h3>
          <p class="org">{{ item.organisation }}, {{ l(item.organisationDetail) }}</p>
        </div>
        <div class="how">
          <p>{{ l(item.summary) }}</p>
          <ul role="list" class="highlights">
            <li v-for="highlight in l(item.highlights)" :key="highlight">{{ highlight }}</li>
          </ul>
        </div>
      </li>

      <li v-reveal class="role grid">
        <p class="period">
          <span class="label">{{ t('about.educationTitle') }}</span>
          <span class="dates">{{ education[0]?.start }} — {{ education[0]?.end }}</span>
        </p>
        <div class="what">
          <h3 class="title">{{ education[0] && l(education[0].title) }}</h3>
          <p class="org">{{ education[0]?.school }}</p>
        </div>
        <div class="how">
          <p>{{ education[0] && l(education[0].detail) }}</p>
          <p class="earlier">{{ l(earlierCareer) }}</p>
        </div>
      </li>
    </ol>
  </section>
</template>

<style scoped>
.timeline {
  margin: 0;
}

.role {
  row-gap: var(--space-4);
  padding-block: var(--space-6);
  border-top: 1px solid var(--line);
}

.period,
.what,
.how {
  grid-column: 1 / -1;
}

.period {
  display: grid;
  gap: var(--space-1);
}

.dates {
  font-family: var(--font-mono);
  font-size: var(--step--1);
}

.title {
  font-size: var(--step-2);
  line-height: 1.15;
}

.org {
  margin-top: var(--space-2);
  color: var(--muted);
  font-size: var(--step--1);
}

.how {
  display: grid;
  gap: var(--space-4);
  max-width: 60ch;
  color: var(--ink-soft);
}

.highlights {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  font-size: var(--step--1);
}

.highlights li {
  position: relative;
  padding-left: 1.25rem;
}

.highlights li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.7em;
  width: 0.625rem;
  height: 1px;
  background: var(--ink);
}

.earlier {
  font-size: var(--step--1);
  color: var(--muted);
}

@media (min-width: 64rem) {
  .period {
    grid-column: 1 / 4;
    align-content: start;
  }

  .what {
    grid-column: 4 / 8;
  }

  .how {
    grid-column: 8 / -1;
  }
}
</style>
