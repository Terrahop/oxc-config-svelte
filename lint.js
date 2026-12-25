// oxlint-disable import/no-named-as-default-member
import pluginE18e from '@e18e/eslint-plugin'
import pluginCompat from 'eslint-plugin-compat'
import pluginRegexp from 'eslint-plugin-regexp'
import pluginSecurity from 'eslint-plugin-security'
import pluginSonarJs from 'eslint-plugin-sonarjs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'oxlint'

// Resolve plugins from this package, so consuming projects don't need to install or hoist them
const resolvePlugin = (specifier) => fileURLToPath(import.meta.resolve(specifier))

export const lint = defineConfig({
  ignorePatterns: ['**/node_modules/**'],
  options: {
    denyWarnings: false,
    reportUnusedDisableDirectives: 'error',
    typeAware: true,
    typeCheck: true,
  },
  categories: {
    correctness: 'error',
    pedantic: 'off',
    perf: 'error',
    restriction: 'off',
    style: 'off',
    suspicious: 'error',
  },
  env: {
    browser: true,
    builtin: true,
    es2024: true,
    node: true,
  },
  globals: {
    document: 'readonly',
    window: 'readonly',
  },
  plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'import', 'jsdoc', 'node', 'promise'],
  jsPlugins: [
    { name: 'e18e', specifier: resolvePlugin('@e18e/eslint-plugin') },
    { name: 'regexp', specifier: resolvePlugin('eslint-plugin-regexp') },
    { name: 'sonarjs', specifier: resolvePlugin('eslint-plugin-sonarjs') },
    { name: '@stylistic', specifier: resolvePlugin('@stylistic/eslint-plugin') },
    { name: 'security', specifier: resolvePlugin('eslint-plugin-security') },
    { name: 'compat', specifier: resolvePlugin('eslint-plugin-compat') },
  ],
  extends: [],
  rules: {
    ...pluginCompat.configs['flat/recommended'].rules,
    ...pluginSecurity.configs.recommended.rules,
    ...pluginSonarJs.configs.recommended.rules,
    ...pluginE18e.configs.recommended.rules,
    ...pluginRegexp.configs.recommended.rules,

    eqeqeq: ['error', 'always', { null: 'ignore' }],
    'import/no-cycle': 'warn',
    'import/no-duplicates': 'warn',

    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-debugger': 'error',
    'prefer-const': ['error', { destructuring: 'all' }],

    'sonarjs/no-redundant-jump': 'off',
    'sonarjs/redundant-type-aliases': 'off',
    'sonarjs/todo-tag': 'off',
    'sonarjs/void-use': 'off',

    // 'sort-keys': 'warn',

    'typescript/array-type': ['error', { default: 'array-simple' }],
    'typescript/consistent-return': 'off', // Favor typescripts noImplicitReturns flag instead
    'typescript/consistent-type-imports': 'warn',
    'typescript/explicit-function-return-type': 'off',
    'typescript/explicit-module-boundary-types': 'off',
    'typescript/no-empty-interface': 'off',
    'typescript/no-empty-object-type': 'off',
    'typescript/no-explicit-any': 'error',
    'typescript/no-unsafe-type-assertion': 'off',

    'unicorn/no-abusive-eslint-disable': 'off',
    'unicorn/no-null': 'error',
  },
  overrides: [
    {
      files: ['**/*.config.{js,ts,cjs,mjs}'],
      rules: {
        'import/no-default-export': 'off',
      },
    },
    {
      files: ['**/*.{test.ts,test.js,test.tsx,stories.tsx}', '**/types.ts', '**/test/*'],
      plugins: ['vitest'],
    },
    {
      files: ['**/*.svelte'],
      rules: {
        'import/no-named-export': 'off',
        'import/unambiguous': 'off',

        'no-unassigned-vars': 'off', // Won't work with svelte for now...
        'prefer-const': 'off', // Won't work with svelte for now...

        'sonarjs/unused-import': 'off',
      },
    },
  ],
})
