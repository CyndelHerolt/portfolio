<script setup lang="ts">
import { profile } from '~~/content/profile'

const { t } = useI18n()
const localePath = useLocalePath()
const year = 2026
</script>

<template>
  <footer class="footer">
    <div class="container grid">
      <div class="sign">
        <SiteMonogram :size="40" :animated="false" />
        <p class="role">
          {{ profile.name }}<br />
          <span class="muted">{{ t('hero.titleLine1') }} {{ t('hero.titleLine2').replace(/\.$/, '') }}</span>
        </p>
      </div>

      <ul role="list" class="links">
        <li>
          <a :href="`mailto:${profile.email}`" class="link">{{ profile.email }}</a>
        </li>
        <li><a :href="profile.social.github" class="link" rel="me">GitHub</a></li>
        <li><a :href="profile.social.linkedin" class="link" rel="me">LinkedIn</a></li>
        <li>
          <NuxtLink :to="localePath('/resume')" class="link">{{ t('nav.resume') }}</NuxtLink>
        </li>
      </ul>

      <div class="meta">
        <p>{{ t('footer.colophon') }}</p>
        <p>
          © {{ year }} {{ profile.name }}. {{ t('footer.rights') }}
          <NuxtLink :to="localePath('/legal')" class="link">{{ t('footer.legal') }}</NuxtLink>
        </p>
      </div>
    </div>
    <p class="wordmark display" aria-hidden="true">{{ profile.name }}</p>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: var(--space-9);
  padding-top: var(--space-7);
  border-top: 2px solid var(--ink);
  font-size: var(--step--1);
  overflow: hidden;
}

/* The name, as large as the page allows, cut by the bottom edge. */
.wordmark {
  margin: var(--space-7) 0 -0.12em;
  color: var(--accent);
  font-size: 15.4vw;
  line-height: 0.8;
  white-space: nowrap;
  text-align: center;
}

.grid {
  row-gap: var(--space-6);
}

.sign {
  grid-column: 1 / -1;
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
}

.role {
  line-height: 1.4;
}

.muted {
  color: var(--muted);
}

.links {
  grid-column: 1 / -1;
  display: grid;
  gap: var(--space-2);
  margin: 0;
}

.links a {
  display: inline-block;
  padding-block: var(--space-1);
}

.meta {
  grid-column: 1 / -1;
  display: grid;
  gap: var(--space-2);
  color: var(--muted);
  font-family: var(--font-mono);
  font-size: var(--step--2);
  line-height: 1.6;
}

@media (min-width: 48rem) {
  .sign {
    grid-column: 1 / 4;
  }

  .links {
    grid-column: 4 / 7;
  }

  .meta {
    grid-column: 1 / -1;
  }
}

@media (min-width: 64rem) {
  .sign {
    grid-column: 1 / 5;
  }

  .links {
    grid-column: 5 / 8;
  }

  .meta {
    grid-column: 8 / -1;
    align-self: end;
  }
}
</style>
