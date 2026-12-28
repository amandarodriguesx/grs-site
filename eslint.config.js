import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import grsRules from './tooling/eslint/grs-rules.js';

export default [
    {
        ignores: [
            'vendor',
            'node_modules',
            'public',
            'bootstrap/ssr',
            'storage',
            'design',
            // Gerados pelo Wayfinder.
            'resources/js/{actions,routes,wayfinder}',
        ],
    },
    js.configs.recommended,
    ...tseslint.configs.recommended,
    reactHooks.configs.flat.recommended,
    { files: ['resources/js/**/*.{ts,tsx}'], languageOptions: { globals: globals.browser } },
    { files: ['scripts/**', 'tooling/**', '*.config.{js,ts}'], languageOptions: { globals: globals.node } },
    ...grsRules,
];
