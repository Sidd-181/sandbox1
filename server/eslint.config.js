import js from '@eslint/js'
import globals from 'globals'

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: {
        ...globals.node,
      },
    },
    rules: {
      // Middleware signatures require the unused `next` param (Express) or
      // `req`/`res` even when a specific handler doesn't touch them.
      'no-unused-vars': ['warn', { argsIgnorePattern: '^(req|res|next)$' }],
    },
  },
  {
    ignores: ['node_modules', 'dist'],
  },
]
