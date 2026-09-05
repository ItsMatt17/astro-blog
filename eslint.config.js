import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import css from '@eslint/css'
import { defineConfig } from 'eslint/config'
import json from '@eslint/json'
import eslintPluginAstro from 'eslint-plugin-astro'
import prettier from 'eslint-plugin-prettier/recommended'

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
  },

  ...tseslint.configs.recommended,
  ...eslintPluginAstro.configs.recommended,

  {
    files: ['**/*.json'],
    plugins: { json },
    language: 'json/json',
    extends: ['json/recommended'],
  },
  {
    files: ['**/*.css'],
    plugins: { css },
    language: 'css/css',
    extends: ['css/recommended'],
  },

  {
    files: ['**/*.astro'],
    plugins: { eslintPluginAstro },
  },
  prettier,
])
