<script setup lang="ts">
import { projects } from '~~/content/projects'
import { certifications, education, experience, profile, skills } from '~~/content/profile'
import { formatPeriod } from '~/utils/localize'

/*
 * The résumé is plain, single-column, semantic HTML: the same page is printed
 * to the ATS-friendly PDFs by scripts/render-assets.mjs.
 */
const { t } = useI18n()
const { l, term, locale } = useLocalized()

usePageSeo(() => ({ title: t('seo.resumeTitle'), description: t('seo.resumeDescription') }))

const present = computed(() => t('resume.present'))
const professional = projects.filter((project) => project.kind === 'professional')
const domain = profile.siteUrl.replace('https://', '')
// French typography puts a narrow no-break space before a colon.
const colon = computed(() => (locale.value === 'fr' ? ' :' : ':'))
</script>

<template>
  <div class="container page">
    <div class="screen-only toolbar">
      <h1 class="page-title display">{{ t('resume.title') }}</h1>
      <p class="lede">{{ t('resume.lede') }}</p>
      <div class="actions">
        <UiArrowLink to="/cv/cyndel-herolt-resume-en.pdf" variant="solid" download>{{ t('resume.downloadEn') }}</UiArrowLink>
        <UiArrowLink to="/cv/cyndel-herolt-resume-fr.pdf" variant="outline" download>{{ t('resume.downloadFr') }}</UiArrowLink>
      </div>
    </div>

    <article class="sheet" aria-labelledby="resume-name">
      <header class="sheet-head">
        <div>
          <h2 id="resume-name" class="name">{{ profile.name }}</h2>
          <p class="role">{{ l(profile.role) }}</p>
        </div>
        <ul role="list" class="contact">
          <li>{{ l(profile.location) }}</li>
          <li>
            <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
          </li>
          <li>
            <a :href="profile.siteUrl">{{ domain }}</a>
          </li>
          <li><a :href="profile.social.github">github.com/CyndelHerolt</a></li>
          <li><a :href="profile.social.linkedin">linkedin.com/in/cyndel-herolt</a></li>
        </ul>
      </header>

      <section>
        <h3 class="heading">{{ t('resume.summaryTitle') }}</h3>
        <p>{{ t('resume.summary') }}</p>
        <p class="availability">{{ l(profile.availability) }}</p>
      </section>

      <section>
        <h3 class="heading">{{ t('resume.experienceTitle') }}</h3>
        <div v-for="item in experience" :key="item.start" class="entry">
          <div class="entry-head">
            <h4>{{ l(item.title) }} — {{ item.organisation }}</h4>
            <p class="dates">{{ formatPeriod(item.start, item.end, locale, present) }}</p>
          </div>
          <p class="sub">{{ l(item.contract) }} · {{ l(item.organisationDetail) }}</p>
          <ul>
            <li v-for="highlight in l(item.highlights)" :key="highlight">{{ highlight }}</li>
          </ul>
          <p class="sub">{{ item.stack.join(', ') }}</p>
        </div>
      </section>

      <section>
        <h3 class="heading">{{ t('resume.projectsTitle') }}</h3>
        <div v-for="project in professional" :key="project.slug" class="entry">
          <div class="entry-head">
            <h4>{{ l(project.copy).title }} — {{ l(project.copy).category }}</h4>
            <p class="dates">{{ l(project.period) }}</p>
          </div>
          <p>{{ l(project.copy).summary }}</p>
          <p v-if="project.links.repository" class="sub">{{ project.links.repository.replace('https://', '') }}</p>
        </div>
      </section>

      <section>
        <h3 class="heading">{{ t('resume.skillsTitle') }}</h3>
        <dl class="skills">
          <div v-for="group in skills" :key="group.title.en">
            <dt>{{ l(group.title) }}</dt>
            <dd>
              {{ group.core.map(term).join(', ')
              }}<template v-if="group.familiar.length">; {{ group.familiar.map(term).join(', ') }}</template>
            </dd>
          </div>
        </dl>
      </section>

      <section>
        <h3 class="heading">{{ t('resume.educationTitle') }}</h3>
        <div v-for="item in education" :key="item.start" class="entry">
          <div class="entry-head">
            <h4>{{ l(item.title) }} — {{ item.school }}</h4>
            <p class="dates">{{ item.start }} — {{ item.end }}</p>
          </div>
          <p class="sub">{{ l(item.detail) }}</p>
        </div>
        <div v-for="item in certifications" :key="item.title.en" class="entry">
          <h4>{{ l(item.title) }}</h4>
        </div>
      </section>

      <section>
        <h3 class="heading">{{ t('resume.languagesTitle') }}</h3>
        <p>{{ profile.languages.map((language) => `${l(language.name)}${colon} ${l(language.level)}`).join(' · ') }}</p>
      </section>
    </article>
  </div>
</template>

<style scoped>
.page {
  padding-top: var(--space-8);
}

.toolbar {
  display: grid;
  gap: var(--space-5);
  margin-bottom: var(--space-8);
}

.page-title {
  font-size: var(--step-5);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-display);
}

.lede {
  max-width: 44ch;
  color: var(--ink-soft);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.sheet {
  display: grid;
  gap: var(--space-7);
  max-width: 52rem;
  padding: clamp(1.25rem, 4vw, 4rem);
  border: 1px solid var(--line-strong);
  background: var(--paper);
  font-size: var(--step--1);
  line-height: 1.5;
}

.sheet-head {
  display: grid;
  gap: var(--space-4);
}

.name {
  font-size: var(--step-3);
  letter-spacing: var(--tracking-display);
  line-height: 1;
}

.role {
  margin-top: var(--space-2);
  font-size: var(--step-1);
}

.contact {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-4);
  margin: 0;
  padding: 0;
  list-style: none;
  font-family: var(--font-mono);
  font-size: var(--step--2);
}

.contact a {
  display: inline-flex;
  align-items: center;
  min-height: 1.5rem; /* 24 px touch target (WCAG 2.5.8) */
  text-decoration: none;
}

@media print {
  .contact a {
    min-height: 0;
  }
}

.heading {
  margin-bottom: var(--space-3);
  padding-bottom: var(--space-2);
  border-bottom: 1px solid var(--ink);
  font-family: var(--font-mono);
  font-size: var(--step--2);
  font-weight: 500;
  letter-spacing: var(--tracking-caps);
  text-transform: uppercase;
}

.availability {
  margin-top: var(--space-2);
  color: var(--muted);
}

.entry + .entry {
  margin-top: var(--space-5);
}

.entry-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 var(--space-4);
}

h4 {
  font-size: var(--step-0);
  font-weight: 600;
  letter-spacing: -0.01em;
}

.dates {
  font-family: var(--font-mono);
  font-size: var(--step--2);
  white-space: nowrap;
}

.sub {
  color: var(--muted);
}

.entry ul {
  margin: var(--space-2) 0;
  padding-left: 1.1rem;
}

.entry li + li {
  margin-top: var(--space-1);
}

.skills {
  display: grid;
  gap: var(--space-2);
}

.skills dt {
  font-weight: 600;
  display: inline;
}

.skills dt::after {
  content: ': ';
}

/* French typography: a narrow no-break space before the colon. */
.skills:lang(fr) dt::after {
  content: '\202F: ';
}

.skills dd {
  display: inline;
}

@media print {
  .page {
    padding: 0;
  }

  .sheet {
    max-width: none;
    padding: 0;
    border: 0;
    gap: 12pt;
    font-size: 9pt;
    color: #000;
    background: #fff;
  }

  .heading {
    border-color: #000;
  }

  /* Tight tracking makes PDF text extractors (and so ATS parsers) merge words. */
  .sheet :where(h2, h3, h4, p, li, dt, dd) {
    letter-spacing: normal;
  }

  .entry {
    break-inside: avoid;
  }
}
</style>

<style>
@media print {
  .header,
  .footer,
  .skip-link,
  .screen-only {
    display: none !important;
  }

  html,
  body {
    background: #fff !important;
  }

  @page {
    size: A4;
    margin: 14mm 16mm;
  }
}
</style>
