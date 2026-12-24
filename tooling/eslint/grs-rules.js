/**
 * Regras de arquitetura e de design do front da GRS.
 *
 * Importe no eslint.config.js do projeto:
 *   import grsRules from './tooling/eslint/grs-rules.js';
 *   export default [...configDoStarterKit, ...grsRules];
 *
 * 1. Camadas (eslint-plugin-boundaries): pages -> layouts/sections -> ui -> lib.
 *    Quem está embaixo nunca importa quem está em cima. Detalhes em docs/03-arquitetura.md.
 * 2. Tokens: nenhuma cor, medida ou estilo inline solto em componentes.
 *    Tudo vem das classes geradas de design/tokens/tokens.json.
 */
import boundaries from 'eslint-plugin-boundaries';

const JS = 'resources/js';

/** Política "a camada X pode importar Y" no formato do eslint-plugin-boundaries 7. */
const allow = (from, to) => ({
    from: { element: { type: from } },
    allow: to.map((type) => ({ to: { element: { type } } })),
});

const designTokenRules = [
    'error',
    {
        selector: 'Literal[value=/#[0-9a-fA-F]{3,8}\\b/]',
        message: 'Cor solta. Use as cores do design system (bg-surface, text-accent...). Fonte: design/tokens/tokens.json.',
    },
    {
        selector: 'TemplateElement[value.raw=/#[0-9a-fA-F]{3,8}\\b/]',
        message: 'Cor solta. Use as cores do design system (bg-surface, text-accent...). Fonte: design/tokens/tokens.json.',
    },
    {
        selector: 'Literal[value=/(^|[\\s:])-?[a-z][a-z0-9-]*-\\[(#|\\d|rgb|hsl|calc|clamp|var)/]',
        message: 'Valor arbitrário do Tailwind (ex.: w-[37px]). Use a escala do design system ou crie um token.',
    },
    {
        selector: 'TemplateElement[value.raw=/(^|[\\s:])-?[a-z][a-z0-9-]*-\\[(#|\\d|rgb|hsl|calc|clamp|var)/]',
        message: 'Valor arbitrário do Tailwind (ex.: w-[37px]). Use a escala do design system ou crie um token.',
    },
    {
        selector: 'JSXAttribute[name.name="style"]',
        message: 'Estilo inline. Use classes do Tailwind com os tokens; só as cenas 3D (resources/js/three) podem usar style.',
    },
];

export default [
    {
        files: [`${JS}/**/*.{ts,tsx}`],
        plugins: { boundaries },
        settings: {
            'import/resolver': { typescript: { alwaysTryTypes: true } },
            'boundaries/include': [`${JS}/**/*`],
            'boundaries/elements': [
                { type: 'pages', pattern: `${JS}/pages` },
                { type: 'layouts', pattern: `${JS}/layouts` },
                { type: 'sections', pattern: `${JS}/sections` },
                { type: 'ui', pattern: `${JS}/components/ui` },
                { type: 'three', pattern: `${JS}/three` },
                { type: 'lib', pattern: `${JS}/lib` },
                { type: 'i18n', pattern: `${JS}/i18n` },
                { type: 'types', pattern: `${JS}/types` },
                { type: 'routes', pattern: `${JS}/{routes,actions,wayfinder}` },
            ],
        },
        rules: {
            'boundaries/dependencies': [
                'error',
                {
                    default: 'disallow',
                    message: 'Camada "{{from.element.types.[0]}}" não pode importar "{{to.element.types.[0]}}". Veja docs/03-arquitetura.md.',
                    policies: [
                        allow('pages', ['layouts', 'sections', 'ui', 'lib', 'i18n', 'types', 'routes']),
                        allow('layouts', ['sections', 'ui', 'lib', 'i18n', 'types', 'routes']),
                        allow('sections', ['sections', 'ui', 'three', 'lib', 'i18n', 'types', 'routes']),
                        allow('ui', ['ui', 'lib', 'types']),
                        allow('three', ['three', 'lib', 'types']),
                        allow('lib', ['lib', 'types']),
                        allow('i18n', ['lib', 'types']),
                        allow('types', ['types']),
                    ],
                },
            ],
        },
    },
    {
        // Cenas 3D só entram por import dinâmico (React.lazy), para nunca pesar na primeira tela.
        files: [`${JS}/sections/**/*.{ts,tsx}`],
        rules: {
            'no-restricted-imports': [
                'error',
                {
                    patterns: [
                        {
                            group: ['@/three/*', '**/three/*'],
                            message: 'Cena 3D só com import dinâmico: lazy(() => import("@/three/...")). Veja ADR 0006.',
                        },
                        {
                            group: ['@react-three/*'],
                            message: 'Three.js fica só em resources/js/three, carregado sob demanda.',
                        },
                    ],
                    paths: [{ name: 'three', message: 'Three.js fica só em resources/js/three, carregado sob demanda.' }],
                },
            ],
        },
    },
    {
        files: [`${JS}/{pages,layouts,sections,components}/**/*.tsx`],
        rules: {
            'no-restricted-syntax': designTokenRules,
        },
    },
];
