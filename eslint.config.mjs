// @ts-check
import prettier from 'eslint-config-prettier'
import withNuxt from './.nuxt/eslint.config.mjs'

// Formatting belongs to Prettier; ESLint checks correctness only.
export default withNuxt(
  { ignores: ['public/**', 'assets-src/**', 'content/generated/**', 'playwright-report/**', 'test-results/**'] },
  prettier,
)
