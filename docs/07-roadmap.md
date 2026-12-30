# Roadmap

O projeto anda em fases curtas. Cada fase termina em algo que dá para abrir e testar, e só começa quando a anterior passou no critério de saída. Ao começar uma fase, cole no Claude Code o prompt indicado.

| Fase | Entrega | Critério de saída |
| --- | --- | --- |
| 0a · Planejamento | Brief, design system, mockups aprovados, este repositório | Feita (cliente aprovou em 24/12/2026) |
| 0b · Fundação no código | Laravel rodando no Docker com todas as verificações | `composer check`, `npm run check` e CI verdes |
| 1 · MVP navegável | Home e pedido de orçamento funcionando, em PT e EN | Testado por algumas pessoas reais no celular |
| 2 · Portfólio e painel | Painel para obras, serviços e pedidos; páginas de projetos e serviços | Primeiras obras reais cadastradas |
| 3 · 3D e movimento | Cena 3D no hero e nos serviços, com versão sem 3D | Metas de performance atingidas |
| 4 · Lançamento | Fotos oficiais, SEO, analytics, hospedagem e domínio | Site no ar no domínio da GRS |

---

## Fase 0b · Fundação no código

**Prompt para o Claude Code:**

> Leia o CLAUDE.md e a seção "Fase 0b" de docs/07-roadmap.md. Execute a fase 0b. Comece me mostrando o plano. Não implemente nenhuma tela ainda.

**Passos**

1. **Criar o Laravel numa pasta temporária**, pelo Docker, com o starter kit oficial de React:
   ```bash
   docker run --rm -u "$(id -u):$(id -g)" -v "$(pwd):/app" -w /app \
     laravelsail/php84-composer:latest \
     composer create-project laravel/react-starter-kit _skeleton
   ```
2. **Juntar com este repositório sem sobrescrever o kit**: copie de `_skeleton/` tudo o que não existe aqui (`rsync -a --ignore-existing _skeleton/ ./`). Para `.gitignore` e `.editorconfig`, junte os dois conteúdos. O `README.md` e o `CLAUDE.md` daqui ficam. Os workflows do starter kit em `.github/workflows/` saem (o `ci.yml` daqui já cobre lint e testes). Apague `_skeleton/`.
3. **Sail** com MySQL, Redis e Mailpit, PHP 8.4: `php artisan sail:install --with=mysql,redis,mailpit`. Ajuste o `.env.example` (`APP_LOCALE=pt_BR`, `APP_FALLBACK_LOCALE=pt_BR`, `APP_FAKER_LOCALE=pt_BR`, `APP_TIMEZONE=America/Sao_Paulo`, mail para o Mailpit) e acrescente as chaves vazias `GRS_WHATSAPP`, `GRS_EMAIL_PEDIDOS`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`.
4. **Tirar o que o site não usa do starter kit**: cadastro, login, dashboard e páginas de configurações do usuário do público (rotas, controllers, páginas React, testes). Fica o model `User`, que serve ao painel. Remova também os componentes do shadcn e o tema padrão de cores; a UI vem do nosso design system.
5. **Ferramentas do backend**: `larastan/larastan` e `deptrac/deptrac` como dependências de desenvolvimento. Scripts no `composer.json`:
   - `pint` → `pint`, `pint:test` → `pint --test`
   - `stan` → `phpstan analyse --memory-limit=1G`
   - `deptrac` → `deptrac analyse --no-progress`
   - `test` → `pest --parallel`
   - `check` → `@pint:test`, `@stan`, `@deptrac`, `@test`, `@composer audit`
6. **Ferramentas do front**: `eslint-plugin-boundaries` e `eslint-import-resolver-typescript`. Acrescente `tooling/eslint/grs-rules.js` ao `eslint.config.js` e ligue `strict: true` e `noUncheckedIndexedAccess: true` no `tsconfig.json`. Scripts no `package.json`:
   - `tokens` → `node scripts/build-tokens.mjs`, `tokens:check` → `node scripts/build-tokens.mjs --check`
   - `lint` → `eslint . --max-warnings=0`, `types` → `tsc --noEmit`
   - `test` → `vitest run` (instale Vitest e Testing Library)
   - `check` → `npm run tokens:check && npm run lint && npm run types && npm run test && npm run build && npm run build:ssr`
7. **Estilos**: em `resources/css/app.css`, importe o Tailwind e depois `./tokens.generated.css`. Carregue as fontes no `app.blade.php` (ver `docs/02-design-system.md`). Fundo `bg-bg`, texto `text-ink`, foco laranja global.
8. **Filament 5** com o painel em `/admin`: MFA por app autenticador obrigatório, sem cadastro, cor primária `#ef8f22`, tema escuro, logo `public/brand/grs-wordmark.svg`. Comando `grs:criar-admin` para criar o primeiro usuário.
9. **Pastas das camadas** (`app/Domain`, `app/Application`, `app/Infrastructure`) com um `.gitkeep`. Os `CLAUDE.md` delas já estão no repositório.
10. **Página provisória** em `/` usando só tokens: wordmark, título "SOLUÇÕES COMPLETAS / PARA GRANDES PROJETOS" em `display-xl` e o botão primário. Serve para provar que tokens, fontes e SSR funcionam.
11. **Rodar tudo** (`sail composer check`, `sail npm run check`) e corrigir até ficar verde. Ajustes finos nas configs (`deptrac.yaml`, `phpstan.neon`, testes de arquitetura) são permitidos se a regra continuar a mesma.
12. **Commit e push**; conferir o CI verde no GitHub.

**Critério de saída:** `sail up -d` sobe tudo; http://localhost mostra a página provisória com Saira e as cores da marca; http://localhost/admin pede login com dois fatores; `sail composer check`, `sail npm run check` e o CI passam.

---

## Fase 1 · MVP navegável

**Prompt para o Claude Code:**

> Leia o CLAUDE.md e a seção "Fase 1" de docs/07-roadmap.md. Planeje a fase 1 em etapas pequenas (uma por item da lista) e me mostre o plano. Implemente uma etapa por vez, com testes, e pare ao fim de cada uma para eu conferir no navegador.

**Etapas**

1. **Componentes de UI** a partir de `design/components/` e dos mockups: `Button` (4 variantes), `Eyebrow`, `ServiceCard`, `ProjectCard`, `Field`, `Stepper`, `WhatsAppFab`, `Icon` (lucide, traço 1,5).
2. **Layout do site**: topo (link ativo com borda inferior laranja de 2px), menu de celular em tela cheia, rodapé, convite final ao orçamento, WhatsApp flutuante, seletor PT/EN.
3. **Idiomas**: rotas em `/` e `/en` com URLs traduzidas, middleware de idioma, arquivos `lang/pt_BR` e `lang/en` com os textos de `docs/08-conteudo.md`, `hreflang` e `canonical` (ADR 0005).
4. **Home** idêntica ao mockup (`design/mockups/capturas/` e `source/Main.dc.html`): hero, serviços, Sobre, obras entregues, como trabalhamos, convite final. Serviços e obras chegam do controller (por enquanto de uma lista fixa, com as fotos de `resources/images/`: ADR 0011). Imagens com `vite-imagetools`.
5. **Domínio do orçamento**: `PedidoDeOrcamento`, objetos de valor (`Telefone`, `Email`, `Cidade`, `PrazoDesejado`, `Servico`), `StatusDoPedido`, repositório, testes de unidade.
6. **Caso de uso `EnviarPedidoDeOrcamento`** com as portas `VerificadorDeCaptcha`, `NotificadorDePedido` e `ArmazenamentoDeFotos`, e as implementações (Turnstile, e-mail pelo Mailpit, disco privado). Rate limit e validação conforme `docs/04-seguranca.md`.
7. **Página de orçamento** em 3 passos + confirmação, como `source/Orcamento.dc.html`. `?servico=quadras` já marca o serviço. Confirmação com link `https://wa.me/<GRS_WHATSAPP>` e texto pronto com o resumo.
8. **Página de privacidade** (texto provisório marcado para revisão do cliente).
9. **Eventos de analytics** num só lugar (`lib/analytics.ts`), ainda sem fornecedor: clique em "Solicitar orçamento", envio do formulário, clique no WhatsApp.
10. **Lighthouse CI** ligado em todo pull request com as metas de `docs/05-3d-e-performance.md`.

**Critério de saída:** algumas pessoas reais pedem orçamento pelo celular; o e-mail chega no Mailpit com fotos; nenhuma verificação falha; Lighthouse dentro da meta.

---

## Fase 2 · Portfólio e painel

**Prompt para o Claude Code:**

> Leia o CLAUDE.md e a seção "Fase 2" de docs/07-roadmap.md. Planeje a fase 2 em etapas pequenas, me mostre o plano e implemente uma etapa por vez.

**Etapas**

1. **Domínio do portfólio e do catálogo**: `Projeto`, `CategoriaDeProjeto`, `Servico`, com textos em PT e EN. Escolher e registrar em ADR o pacote de campos traduzíveis e o de fotos.
2. **Painel**: recursos de Projetos (fotos, categoria, cidade, ano, descrição, destaque, publicado), Serviços (textos e foto) e Pedidos de orçamento (lista, filtro por status, detalhe com fotos por URL assinada, mudança de status por caso de uso, exportar e apagar dados).
3. **Páginas de serviço** (`/servicos/{slug}`), cada uma com obras daquela categoria e o convite ao orçamento com o serviço já marcado.
   O visual está no projeto de design "GRS — Mockups do site" (`Servico.dc.html`, `ServicoCelular.dc.html` e as variações Skate, Parkour, Estruturas e Laser), ainda não copiado para `design/mockups/`. Os cards da home passam a abrir estas páginas, em vez do orçamento.
4. **Projetos**: lista com filtro por categoria (`/projetos`) e página de cada obra com galeria, ficha técnica e "Quer algo parecido?".
5. **Página Sobre e processo**; depoimentos e perguntas frequentes só se houver conteúdo real.
6. **Faixa de números** na home só com números reais vindos do painel.

**Critério de saída:** o responsável cadastra sozinho as primeiras obras reais e elas aparecem no site nos dois idiomas.

---

## Fase 3 · 3D e movimento

**Prompt para o Claude Code:**

> Leia o CLAUDE.md, docs/05-3d-e-performance.md e a seção "Fase 3" de docs/07-roadmap.md. Planeje a fase 3, começando por um protótipo da cena do hero, e me mostre o plano.

**Etapas**

1. Pipeline dos modelos: SketchUp → glTF → Blender → `gltf-transform` (Draco/Meshopt, KTX2), documentado em `docs/` e com script.
2. Infraestrutura 3D em `resources/js/three`: carregamento sob demanda, detecção de aparelho fraco e de "reduzir movimento", troca suave da foto pela cena.
3. Cena do hero: estrutura que se monta com a rolagem (GSAP ScrollTrigger + Lenis), iluminada em laranja.
4. Uma cena por serviço e o visualizador nos projetos que tiverem modelo.
5. Movimentos do resto do site: entradas de texto, linhas de luz que acendem, parallax leve.

**Critério de saída:** metas de `docs/05-3d-e-performance.md` atingidas no celular, com e sem 3D.

---

## Fase 4 · Lançamento

**Etapas**

1. Fotos oficiais das obras no lugar das ilustrativas. Nenhum `[Cidade]`, `[Ano]`, `[prazo]` ou `[WhatsApp]` sobrando (o CI pode procurar por eles).
2. SEO: `sitemap.xml`, `robots.txt`, dados estruturados (`LocalBusiness` e `Service` com área atendida PR e SP), títulos e descrições por página, imagens de compartilhamento.
3. Analytics escolhido e ligado aos eventos da fase 1 (com consentimento se usar cookies).
4. Hospedagem com PHP 8.4, Node (para o SSR), MySQL, Redis opcional e HTTPS; deploy automático pelo GitHub. Decidir em ADR.
5. Domínio, e-mail do domínio e Turnstile com as chaves de produção.
6. Se a hospedagem usar proxy: `trustProxies` no `bootstrap/app.php`. Sem ele, todos os visitantes contam como um IP no limite de envios, e o HSTS não sai.
7. Páginas de erro com a marca nos dois idiomas (404, 419, 500), e aviso no formulário quando a sessão vence antes do envio.
8. CSP valendo (sai do modo relatório), backups diários testados, `APP_DEBUG=false`.
9. Revisão final de textos e da política de privacidade com o cliente.

**Critério de saída:** site no ar, primeiro pedido real recebido.
