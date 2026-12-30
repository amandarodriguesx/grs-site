# Plano da fase 1: MVP navegável

- **Status:** aprovado em 27/12/2026
- **Data:** 27/12/2026

Resultado: a home e o pedido de orçamento funcionam em português e inglês, o e-mail chega no Mailpit com as fotos, as verificações passam e algumas pessoas reais testam pelo celular.

Cada etapa é um branch e um pull request. Ao fim de cada uma eu paro, digo o que abrir no navegador e espero o seu ok.

## Decisões para aprovar

| # | Ponto | Proposta |
| --- | --- | --- |
| 1 | O roadmap pede serviços e obras vindos de um seeder, mas o formato dos campos em dois idiomas só será escolhido na fase 2. | Não criar essas tabelas agora. O controller recebe os dados por uma interface do domínio, e a implementação provisória lê uma lista fixa. Na fase 2 só a implementação muda. |
| 2 | As páginas de serviço, projetos e Sobre são da fase 2, e o mockup tem links para elas. | No menu, "A empresa", "Serviços", "Projetos" e "Contato" rolam até a seção da home. "Saiba mais" dos serviços abre o orçamento com o serviço marcado. "Galeria", "Ver galeria completa" e o "Saiba mais" do Sobre só aparecem na fase 2. |
| 3 | O brief pede topo fixo; o mockup, por ser uma imagem parada, não mostra isso. | Topo fixo, transparente sobre a foto e com fundo `bg` depois que a página rola. |
| 4 | O brief põe o seletor PT/EN no topo; o mockup aprovado, no rodapé. | Rodapé, como no mockup, e também dentro do menu do celular. |
| 5 | O título do orçamento no mockup vai de 44px a 80px, e o maior estilo dos tokens tem 46px. | Criar um token para ele, em vez de diminuir o título aprovado. |
| 6 | O Turnstile ainda não tem chaves. | Sem chaves, o captcha é aceito só no ambiente local e nos testes. Em produção, sem chaves, o envio é recusado. |
| 7 | O e-mail sai pela fila, mas o `sail up -d` não liga nenhum processador de fila. | Acrescentar um serviço de fila ao `compose.yaml`. |

## Etapas

A ordem muda um pouco em relação ao roadmap: os idiomas vêm antes do layout, porque topo e rodapé já usam os textos traduzidos, e a home foi dividida em duas.

1. **Tokens e componentes.** Tokens que o mockup usa e ainda não existem: fundos do rodapé e do Sobre, véus das fotos, recorte inclinado e título do orçamento. Componentes `Button` (4 variantes, também como link), `Eyebrow`, `Icon`, `ServiceCard`, `ProjectCard`, `Field`, `Stepper` e `WhatsAppFab`.
   *Conferir:* uma página só do ambiente local com todos os componentes.
2. **Idiomas, rotas e cabeçalhos de segurança.** Rotas `pt.*` e `en.*`, middleware de idioma, `useT()` com chaves tipadas, `hreflang`, `canonical` e `<html lang>`. Cabeçalhos de `docs/04-seguranca.md`, com a CSP em modo relatório, para cada tela nova já nascer dentro dela.
   *Conferir:* `/` e `/en`.
3. **Layout do site.** Topo, menu de celular em tela cheia, convite final, rodapé, WhatsApp flutuante e seletor PT/EN. Redes sociais ficam escondidas até o cliente confirmar quais existem.
   *Conferir:* menu no celular, navegação só pelo teclado e troca de idioma.
4. **Home, parte 1.** Hero com carrossel de fotos (incluído em 27/12/2026, `docs/02-design-system.md`) e grade de serviços, com `vite-imagetools` gerando WebP e AVIF em vários tamanhos.
   *Conferir:* lado a lado com o mockup, em 390px e 1440px.
5. **Home, parte 2.** Sobre, obras entregues com filtro e como trabalhamos. A página provisória sai.
   *Conferir:* home inteira, nos dois idiomas.
6. **Domínio do orçamento.** `PedidoDeOrcamento`, `Telefone`, `Email`, `Cidade`, `PrazoDesejado`, `Servico`, `StatusDoPedido`, `Idioma` e a interface do repositório, com testes de unidade.
   *Conferir:* só testes; não há tela.
7. **Enviar o pedido.** Caso de uso `EnviarPedidoDeOrcamento`, tabela de pedidos, Turnstile, e-mail pela fila, fotos em disco privado e limite de envios.
   *Conferir:* um pedido de teste chegando no Mailpit.
8. **Página de orçamento.** Os 3 passos, as perguntas de cada serviço no passo 2 (recolhidas em "Quero detalhar mais (opcional)", ADR 0014), `?servico=quadras`, erros em texto e a confirmação com o link do WhatsApp e o resumo pronto.
   *Conferir:* pedido completo pelo celular, com foto, nos dois idiomas.
9. **Privacidade e eventos.** `/privacidade` e `/en/privacy` com texto provisório marcado para revisão, e `lib/analytics.ts` com os três eventos, sem fornecedor.
   *Conferir:* link do rodapé e do consentimento.
10. **Lighthouse e fechamento.** Corrigir e ligar o Lighthouse no CI, revisar com o agente `revisor-arquitetura` e testar com pessoas reais.
    *Conferir:* metas de `docs/05-3d-e-performance.md` e o critério de saída.

## Detalhes que evitam problema

- **Fotos do pedido:** cada uma é girada para a posição certa, reduzida e regravada sem metadados. Cinco fotos de 8 MB não cabem num e-mail comum. Um limite de pixels impede que uma foto enorme derrube o servidor.
- **iPhone:** o campo de fotos pede JPG, PNG e WebP pelo nome, para o iPhone converter as fotos HEIC antes de enviar.
- **Confirmação:** os dados vêm da sessão. Nenhum endereço mostra o pedido de outra pessoa.
- **Limites de envio** (5 por hora por IP e 3 por telefone) ficam em `config/grs.php`. No dia do teste, todos na mesma rede Wi-Fi contam como um IP só.
- **Largura do conteúdo:** 1280px, como nos tokens, e não os 1320px do mockup. Os botões de filtro têm 44px de altura, e não 42px, pela regra de toque.
- **Foto do hero:** a original tem 1672px, então os tamanhos vão até 1600px, e não 2400px. A versão maior depende da foto oficial.
- **Textos que faltam em `docs/08-conteudo.md`:** os cards de serviço do orçamento em inglês, os filtros de obras, o `alt` das fotos e o título e a descrição de cada página. Eu proponho e marco para revisão.
- **Job do Lighthouse:** hoje falharia, porque usa o `.env.example`, que pede MySQL e Redis, e o job não tem nenhum dos dois. O `preset: mobile` do `lighthouserc.json` também precisa ser conferido.

## O que preciso de você ou do cliente

Nada disso impede o começo. Até chegar, uso os marcadores.

| Dado | Até quando |
| --- | --- |
| WhatsApp oficial (`GRS_WHATSAPP`) | etapa 8, para testar o link de verdade |
| E-mail que recebe os pedidos (`GRS_EMAIL_PEDIDOS`) | etapa 7 pode usar um endereço fictício no Mailpit |
| Prazo de resposta que dá para prometer | etapa 10, para as pessoas não verem `[prazo]` |
| Responsável pelos dados (LGPD) | etapa 9, ou fica marcado no texto |
| Quem vai testar e como | etapa 10 |

**Como as pessoas testam:** o site roda só na sua máquina. O mais simples é cada pessoa abrir no próprio celular, na mesma rede Wi-Fi. Para testar de longe é preciso publicar uma versão de teste, e isso é uma decisão à parte.

## ADRs desta fase

- Conteúdo provisório de serviços e obras atrás de interface (etapa 4).
- CSP: pacote `spatie/laravel-csp` ou middleware próprio (etapa 2).
- Imagens com `vite-imagetools` (etapa 4).
- Tratamento das fotos enviadas (etapa 7).

## Fora desta fase

- Páginas de serviço, projetos, galeria e Sobre; pedidos no painel: fase 2.
- 3D e animações de entrada: fase 3.
- Fotos reais, sitemap, dados estruturados e CSP valendo: fase 4.
- **Apagar pedidos depois de 24 meses** (`grs:limpar-pedidos-antigos`): `docs/04-seguranca.md` pede, mas nenhuma etapa do roadmap cria. Sugiro a fase 2, junto com "apagar dados" do painel.

## Riscos

- **Performance no celular:** a foto do hero e as fontes do Google são o maior peso. Se a meta de 2,5 s não for atingida, hospedo as fontes no site, com ADR.
- **CSP no painel:** o Filament precisa de permissões que o site público não precisa. O painel terá uma política própria.
