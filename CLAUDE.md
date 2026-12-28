# GRS — site institucional e de orçamentos

Site da **GRS Indústria Metalúrgica**: mostra obras entregues e leva o visitante a pedir orçamento. Atende o Paraná e São Paulo. Português (padrão) e inglês.

Leia antes de mexer em qualquer coisa:

| Assunto | Arquivo |
| --- | --- |
| O que o site é, público, conversão, mapa | `docs/01-brief.md` |
| Cores, tipos, componentes, voz | `docs/02-design-system.md` |
| Camadas, pastas e regras de dependência | `docs/03-arquitetura.md` |
| Segurança e LGPD | `docs/04-seguranca.md` |
| 3D, movimento e metas de performance | `docs/05-3d-e-performance.md` |
| Ambiente Docker (Sail) | `docs/06-ambiente.md` |
| Fases do projeto e o que cada uma entrega | `docs/07-roadmap.md` |
| Textos aprovados da home e do orçamento | `docs/08-conteudo.md` |
| O que ainda não foi decidido | `docs/09-decisoes-em-aberto.md` |
| Decisões tomadas e por quê | `docs/adr/` |

O visual aprovado pelo cliente está em `design/mockups/`. As capturas mostram o resultado; os arquivos `source/*.dc.html` têm as medidas e os textos exatos. **O mockup aprovado vence o brief** quando os dois divergem (ex.: os serviços são uma grade de cards, não painéis inclinados).

## Stack

Laravel 13 · PHP 8.4 · Inertia 3 com SSR · React 19 · TypeScript strict · Tailwind 4 · Filament 5 (painel em `/admin`) · MySQL 8 · Redis · Pest · React Three Fiber (só na fase 3). Tudo roda em Docker pelo Laravel Sail. Por quê: `docs/adr/0001-stack.md`.

## Comandos

Sempre pelo Sail (`./vendor/bin/sail`, ou o alias `sail`). Nunca rode `php`, `composer` ou `npm` direto na máquina.

```bash
sail up -d                 # sobe app, MySQL, Redis e Mailpit
sail npm run dev           # Vite com hot reload
sail composer check        # Pint, PHPStan, deptrac e Pest: tudo do backend
sail npm run check         # tokens, ESLint, tipos e build: tudo do front
sail artisan test --filter=Nome   # um teste só
sail npm run tokens        # regenera o CSS dos tokens depois de mudar design/tokens/tokens.json
sail npm run textos        # regenera os tipos dos textos depois de mudar lang/ ou config/grs.php
```

Mailpit (e-mails de teste): http://localhost:8025. Site: http://localhost. Painel: http://localhost/admin.

## Regras que o build garante

Se uma destas quebrar, o CI falha. Não desligue a verificação; corrija o código.

1. **Domínio é PHP puro.** `app/Domain` não importa nada de `Illuminate`, `Laravel`, `Inertia`, `Filament`, `Carbon` nem de outras camadas. (Pest arch + deptrac)
2. **Casos de uso só conhecem o domínio.** `app/Application` depende de `app/Domain` e das próprias interfaces (portas). (Pest arch + deptrac)
3. **Controllers são finos.** Recebem a request validada, chamam um caso de uso e respondem. Sem Eloquent, sem `DB::`, sem regra de negócio. (Pest arch)
4. **Infraestrutura implementa as portas.** Eloquent, e-mail, Turnstile e arquivos ficam em `app/Infrastructure` e são ligados às interfaces no `AppServiceProvider`.
5. **Tipos em tudo.** PHPStan no nível máximo, `declare(strict_types=1)` em todo arquivo PHP, TypeScript strict sem `any`.
6. **Camadas do front.** `pages → layouts/sections → components/ui → lib`. Quem está embaixo nunca importa quem está em cima. (ESLint boundaries)
7. **Nenhuma cor ou medida solta.** Só as classes geradas dos tokens: `bg-surface`, `text-accent`, `display-xl`, `rounded-md`, `shadow-glow-line`. Sem `#hex`, sem `w-[37px]`, sem `style={{}}` (exceto em `resources/js/three`). (ESLint)
8. **3D é opcional.** Cenas só por `lazy(() => import(...))`, com imagem no lugar quando há "reduzir movimento" ou aparelho fraco. (ESLint)

## Regras que dependem de você (o CI não pega tudo)

- **Texto de interface sai dos arquivos de tradução** (`lang/pt_BR`, `lang/en`), nunca escrito no componente. Conteúdo de obras e serviços vem do banco, cadastrado no painel.
- **Nunca invente dados**: números de obras, anos, clientes, depoimentos, prazos, telefone. Use os marcadores `[Cidade]`, `[Ano]`, `[prazo]` e registre em `docs/09-decisoes-em-aberto.md`.
- **Linguagem do domínio em português, sem acento**: `Projeto`, `PedidoDeOrcamento`, `EnviarPedidoDeOrcamento`. Termos técnicos do Laravel continuam em inglês: `Controller`, `Request`, `Middleware`, `ServiceProvider`. Repositórios e portas seguem o domínio: `PedidoDeOrcamentoRepositorio`, `NotificadorDePedido`. (ADR 0002)
- **Mobile first.** Monte primeiro em 390px, depois amplie. Alvo de toque mínimo de 44px.
- **Acessibilidade**: foco visível em laranja, `alt` em toda foto de obra, erros de formulário em texto.
- **Segredos só no `.env`.** Nunca leia, copie ou mostre o conteúdo do `.env`. Chaves novas vão para `.env.example` com valor vazio.
- **Decisão nova de arquitetura, biblioteca ou serviço externo = ADR novo** em `docs/adr` (use a skill `novo-adr`).

## Como trabalhar aqui

- Siga a fase atual de `docs/07-roadmap.md`. Não adiante fases sem pedir.
- Antes de codar uma tela, abra a captura e o `.dc.html` do mockup correspondente.
- Use as skills do projeto: `novo-caso-de-uso`, `nova-secao`, `novo-adr`. Para revisar uma entrega, use o agente `revisor-arquitetura`.
- Cada mudança vem com teste: caso de uso com teste de unidade, rota com teste de feature, componente com ao menos o caminho feliz.
- **Pronto** = `sail composer check` e `sail npm run check` passando, e a tela conferida em 390px e em 1440px.
- Commits pequenos, em português, no formato `tipo: descrição` (`feat: formulário de orçamento em 3 passos`).
