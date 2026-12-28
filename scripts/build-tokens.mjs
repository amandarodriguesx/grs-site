#!/usr/bin/env node
/**
 * Gera resources/css/tokens.generated.css a partir de design/tokens/tokens.json.
 *
 * design/tokens/tokens.json é a única fonte das cores, tipos, espaços, cantos e sombras.
 * Nunca edite o CSS gerado à mão: mude o JSON e rode `npm run tokens`.
 * O CI roda `npm run tokens:check` e falha se o arquivo gerado estiver desatualizado.
 *
 * Saída: um bloco @theme do Tailwind 4 (cores, fontes, cantos, sombras, container,
 * pontos de quebra) e um @utility por estilo de texto (display-xl, label...), véu de foto
 * (scrim-hero...), recorte (clip-slant) e ponto focal de foto (focal-hero-quadra...).
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = resolve(root, 'design/tokens/tokens.json');
const target = resolve(root, 'resources/css/tokens.generated.css');
const checkOnly = process.argv.includes('--check');

/**
 * Tamanho mínimo no celular dos estilos fluidos (o máximo é o fontSize do token).
 * Vem do README do design system, seção Tipografia.
 */
const FLUID_MIN = {
  'display-2xl': { min: '44px', vw: '6vw' },
  'display-xl': { min: '28px', vw: '3.3vw' },
  'display-lg': { min: '28px', vw: '2.9vw' },
  heading: { min: '24px', vw: '2.2vw' },
  body: { min: '16px', vw: '1.2vw' },
};

const tokens = JSON.parse(readFileSync(source, 'utf8'));
const theme = tokens.color.themes[0].id;
const lines = [];
const out = (s = '') => lines.push(s);

out('/* GERADO por scripts/build-tokens.mjs a partir de design/tokens/tokens.json. Não edite. */');
out('');
out('@theme {');
out('  /* Só as cores da marca existem: as cores padrão do Tailwind ficam desligadas. */');
out('  --color-*: initial;');
for (const t of tokens.color.tokens) {
  if (t.name === 'bronze') continue; // bronze existe só dentro dos arquivos da logo
  out(`  --color-${t.name}: ${t.value[theme]};`);
}
out('');
for (const [name, stack] of Object.entries(tokens.type.families)) {
  out(`  --font-${name}: ${stack};`);
}
out('');
out('  --radius-*: initial;');
for (const t of tokens.radius.tokens) out(`  --${t.name}: ${t.value};`);
out('');
out('  --shadow-*: initial;');
for (const t of tokens.shadow.tokens) out(`  --shadow-${t.name}: ${t.value};`);
out('');
out('  /* Largura máxima do conteúdo e pontos de quebra (README do design system, Espaço e layout). */');
out('  --container-site: 1280px;');
out('  --breakpoint-*: initial;');
out('  --breakpoint-sm: 640px;');
out('  --breakpoint-md: 768px;');
out('  --breakpoint-lg: 1024px;');
out('  --breakpoint-xl: 1440px;');
out('}');
out('');
out('/* Espaços do design system como variáveis, para CSS fora das classes do Tailwind. */');
out('/* Na escala do Tailwind (base 4px): space-1=1, space-2=2, space-3=4, space-4=6, space-5=12, space-6=24. */');
out(':root {');
for (const t of tokens.spacing.tokens) out(`  --${t.name}: ${t.value};`);
out('}');

for (const group of tokens.type.groups) {
  for (const s of group.styles) {
    const fluid = FLUID_MIN[s.name];
    const size = fluid ? `clamp(${fluid.min}, ${fluid.vw}, ${s.fontSize})` : s.fontSize;
    out('');
    out(`@utility ${s.name} {`);
    out(`  font-family: var(--font-${group.family});`);
    out(`  font-size: ${size};`);
    out(`  line-height: ${s.lineHeight};`);
    out(`  font-weight: ${s.fontWeight};`);
    if (s.fontStyle) out(`  font-style: ${s.fontStyle};`);
    if (s.letterSpacing) out(`  letter-spacing: ${s.letterSpacing};`);
    if (group.family === 'display' || s.name === 'label') out('  text-transform: uppercase;');
    out('}');
  }
}
/** Um @utility com uma propriedade só, com valor próprio a partir de 1024px quando o token tem `desktop`. */
const utility = (t, property) => {
  out('');
  out(`@utility ${t.name} {`);
  out(`  ${property}: ${t.value};`);
  if (t.desktop) {
    out('  @media (width >= 1024px) {');
    out(`    ${property}: ${t.desktop};`);
    out('  }');
  }
  out('}');
};
for (const t of tokens.scrim.tokens) utility(t, 'background-image');
for (const t of tokens.clip.tokens) utility(t, 'clip-path');
for (const t of tokens.focal.tokens) utility(t, 'object-position');
out('');

const css = lines.join('\n');

if (checkOnly) {
  const current = existsSync(target) ? readFileSync(target, 'utf8') : '';
  if (current !== css) {
    console.error('tokens.generated.css está desatualizado. Rode: npm run tokens');
    process.exit(1);
  }
  console.log('tokens.generated.css em dia.');
} else {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, css);
  console.log(`Gerado ${target.replace(root + '/', '')}`);
}
