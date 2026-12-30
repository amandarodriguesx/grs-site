# GRS — Brief do projeto do site

Exportado do doc "GRS — Brief do projeto do site" em 24/12/2026. Original: https://claude.ai/artifact/5ddsSKXBpYwyjNKbVAQLHF

> **Atualizações depois do brief (valem mais que o texto abaixo):**
> - O cliente aprovou os mockups em 24/12/2026 (`design/mockups/`). Onde o brief e o mockup divergem, vale o mockup.
> - Os serviços aparecem numa **grade de cards com foto e ícone**, não numa faixa de painéis inclinados.
> - A ordem aprovada da home é: hero, serviços, Sobre a GRS, obras entregues, como trabalhamos, convite ao orçamento, rodapé. A faixa de números, os depoimentos e as perguntas frequentes entram quando houver dados reais (ver `docs/07-roadmap.md`).
> - A fase 0 terminou com este repositório.

## Visão geral

O site da GRS é a vitrine digital dos serviços de metalurgia e engenharia do responsável. Ele mostra o que já foi feito e leva o visitante a pedir um orçamento. Tem cara de portfólio, mas toda página termina numa ação de contato.

- **Objetivo principal:** gerar pedidos de orçamento qualificados.
- **Objetivo de apoio:** provar capacidade com obras reais (fotos, escopo, resultado).
- **Padrão de qualidade:** nível de estúdio, com 3D e movimento, nada com cara de template.
- **Abordagem:** faz-e-testa. Cada iteração entrega algo navegável, que é avaliado antes do passo seguinte. O que não funcionar é trocado, por isso conteúdo, layout e 3D ficam bem separados no código.
- **Ainda não existe:** fotos oficiais selecionadas para o site. O logotipo oficial já está pronto e vetorizado no design system GRS.

## Posicionamento

A GRS se apresenta como um serviço que vai até o cliente, não como um galpão que o cliente visita. A foto da fachada entra como referência de clima (escuro, metálico, luz quente), não como mensagem.

- **Mostrar:** obras entregues em campo, equipe montando, detalhes de solda e acabamento, projetos em 3D.
- **Evitar:** endereço em destaque, fotos de fachada, "venha nos visitar", mapa como peça central.
- **Contato:** WhatsApp, formulário de orçamento e a região atendida (Paraná e São Paulo, por enquanto) no lugar de um endereço.

**Tom de voz:** direto, técnico sem jargão, confiante. Fala com "você", usa frases curtas e verbos de ação (projetamos, fabricamos, montamos, entregamos). Sempre que houver dado real, usa número concreto: obras entregues, anos de experiência, prazos.

## Serviços

São cinco serviços, definidos pela referência visual do cliente. Cada um ganha página própria e categoria no portfólio. Os clientes típicos ainda precisam ser confirmados com o responsável.

| Serviço | O que entrega | Cliente típico |
| --- | --- | --- |
| Quadras de futebol sintético | Projeto completo, do piso à cobertura, com alambrado e iluminação | Condomínios, clubes, escolas, arenas |
| Pistas de skate | Estrutura metálica com chapa Skatelite ou resinada | Prefeituras, praças, parques, condomínios |
| Academias de parkour | Estruturas para superação e movimento num só lugar | Academias, escolas, parques |
| Estruturas metálicas | Galpões, coberturas, mezaninos, escadas | Empresas, comércio, agro |
| Corte a laser e dobra de chapa | Peças com precisão e acabamento, sob medida | Indústrias, serralherias, arquitetos |

## Público e jornada

O site atende cinco perfis: moradores (portão, guarda-corpo), empresas e comércio (galpão, cobertura), condomínios e síndicos (quadra, playground), escolas e prefeituras (instalações esportivas) e arquitetos ou construtoras (parceria em obra). Todos fazem o mesmo caminho até o orçamento:

1. **Chega** pelo Google, pelo Instagram ou por indicação, muitas vezes no celular.
2. **Entende em poucos segundos** o que a GRS faz e que dá para pedir orçamento online.
3. **Vê obras parecidas** com o que precisa, filtrando por tipo de serviço.
4. **Ganha confiança** com o processo explicado, depoimentos e números reais.
5. **Pede orçamento** num formulário curto ou direto pelo WhatsApp.
6. **Recebe retorno** no prazo prometido na tela de confirmação.

## Conversão

O pedido de orçamento é a ação principal do site e precisa estar a um clique em qualquer tela. A ideia vem do controleur.ca, que repete o mesmo convite no topo e no hero e explica o processo em passos curtos.

- **Topo fixo:** botão "Solicitar orçamento" na cor de destaque, em todas as páginas.
- **Celular:** botão flutuante de WhatsApp, sempre visível.
- **Hero:** "Solicitar orçamento" como ação principal e "Ver projetos" como secundária.
- **Cada projeto:** termina com "Quer algo parecido?" e abre o formulário com o tipo de serviço já marcado.
- **Antes do rodapé:** faixa grande de convite ao orçamento em todas as páginas.

**Formulário em etapas**, com poucas perguntas por tela para reduzir desistência:

1. Tipo de serviço, em cards com ícone.
2. Detalhes: cidade, medidas aproximadas, prazo desejado e fotos opcionais.
3. Contato: nome, WhatsApp e e-mail.
4. Confirmação com prazo de retorno e atalho para continuar a conversa no WhatsApp.

**O que medir desde o primeiro dia:** cliques em "Solicitar orçamento", formulários enviados, cliques no WhatsApp e a origem de cada visita.

## Mapa do site

O site tem cinco áreas, e o orçamento é a única que aparece em todas as outras.

*Diagrama: Toda página do site leva ao pedido de orçamento (mapa do site · 5 áreas)*

Home\
Serviços · Quadras de futebol · Pistas de skate · Academias de parkour · Estruturas metálicas · Corte e dobra de chapa\
Projetos · Lista com filtro · Página do projeto · Termina com “Quer algo parecido?” e abre o pedido\
Sobre e processo · Como trabalhamos · Depoimentos\
Orçamento · 1. Tipo de serviço · 2. Detalhes da obra · 3. Contato · Confirmação e WhatsApp\
Em todas as páginas · Botão fixo de orçamento no topo · WhatsApp flutuante no celular · faixa de orçamento antes do rodapé

**Seções da home**, na ordem de rolagem:

1. Hero com foto noturna de uma obra entregue (a cena 3D entra por cima), título em itálico e os dois botões.
2. Faixa de números reais: obras entregues, anos de experiência, cidades atendidas.
3. Serviços: grade de cinco cards com foto, ícone e descrição curta, a quadra em destaque. Depois dela, o bloco Sobre a GRS com três diferenciais.
4. Projetos em destaque, em grade com filtro por categoria.
5. Como trabalhamos: contato, projeto, fabricação, montagem e entrega.
6. Depoimentos de clientes.
7. Perguntas frequentes: prazo, região atendida, como funciona o orçamento.
8. Convite final ao orçamento e rodapé com WhatsApp, e-mail, Instagram e região atendida.

## Direção visual

A direção proposta é "aço à noite": fundo grafite quase preto, metal frio como neutro e um único acento laranja vivo (#EF8F22), tirado da referência visual do cliente. O bronze fica só dentro da logo. A referência do cliente tem prioridade sobre as outras: foto noturna com luz laranja, cards de serviço com foto noturna e ícone em laranja, títulos itálicos pesados com a segunda linha em laranja, botões com contorno laranja e um bloco Sobre com três diferenciais.

| Referência | O que levar para a GRS |
| --- | --- |
| Fachada GRS | Preto e grafite, linhas finas de luz âmbar, metal escovado, contraste noturno |
| Architekta | Palavra gigante translúcida atrás do objeto principal, hero imersivo, miniaturas de projetos no canto |
| Summit Steel Works | Título condensado enorme, grade de projetos com filtro por categoria, nome do cliente sobre a foto |
| Hallsten | Preto profundo, faíscas de solda como fonte de luz, traço curto de acento sob o título |
| The Structural Firm | Preto quente com dourado, rótulo pequeno com traço antes do título, "//" como marca gráfica, itálico de contraste, lista de cidades atendidas |
| controleur.ca | Convite ao contato no topo e no hero, processo em passos, cards de serviço com vídeo, depoimentos |

**Paleta inicial** (a versão completa, com 12 cores e regras de uso, está no design system GRS):

| Papel | Cor |
| --- | --- |
| Fundo | #0E0F11 |
| Superfície (cards) | #17191C |
| Linhas e bordas | #2A2D31 |
| Texto principal | #F2F0EB |
| Texto secundário | #9A9A96 |
| Acento laranja | #EF8F22 |
| Aço (letras da logo) | #BFC1BF |

**Tipografia:** Saira 800 itálico para títulos (as curvas quadradas repetem o G e o S da logo, e o itálico pesado vem da referência do cliente), Barlow para texto e IBM Plex Mono para rótulos técnicos, todas guardadas no próprio site (ADR 0015). A mono dá aos projetos um ar de ficha técnica, com campos como tipo, local e ano.

**Elementos gráficos:** linhas de luz laranja com brilho como separadores, recorte inclinado na foto do bloco Sobre, "//" antes de rótulos, grade técnica sutil ao fundo e botões com cantos de 6px.

**Imagens:** fotos reais de obra, com alto contraste e tratamento escuro, mais close de solda e montagem. Nada de banco de imagem genérico.

## 3D e movimento

O 3D é o diferencial do site, mas nunca pode atrasar o caminho até o orçamento: o site funciona inteiro sem ele.

- **Hero da home:** uma estrutura metálica (pórtico ou galpão) que se monta peça por peça conforme o visitante rola a página, iluminada em laranja.
- **Páginas de serviço:** um modelo por frente, como estrutura, quadra coberta, portão e edificação.
- **Projetos:** visualizador 3D nos projetos que tiverem modelo.
- **Ferramentas:** Three.js via React Three Fiber e drei, modelos em glTF/GLB comprimidos (Draco ou Meshopt) e GSAP ScrollTrigger com Lenis para o scroll.
- **Origem dos modelos:** já existem modelos do SketchUp e fotos das obras. Os modelos são exportados para glTF e otimizados no Blender antes de entrar no site.

**Limites de performance** (metas iniciais):

- O 3D carrega depois do texto e dos botões, sem bloquear a primeira tela.
- Cada modelo fica em até cerca de 3 MB.
- A primeira tela aparece em menos de 2,5 s (LCP) no celular.
- Celular fraco e quem ativou "reduzir movimento" recebem imagem ou vídeo no lugar do 3D.

**Movimento no resto do site:** entradas suaves de texto, parallax leve e vídeos curtos em loop nos cards de serviço.

## Requisitos técnicos

O site é bilíngue, totalmente responsivo e seguro desde a primeira versão. Esses três pontos valem para qualquer stack escolhida.

**Responsivo, pensado primeiro para o celular**

- Layout desenhado do celular para o desktop, com pontos de quebra para celular, tablet, notebook e telas grandes.
- Títulos gigantes escalam com a largura da tela, sem quebrar palavras nem estourar a margem.
- Alvos de toque de pelo menos 44 px, menu em tela cheia no celular e formulário de orçamento fácil de preencher com o polegar.
- O 3D vira imagem ou vídeo em celulares fracos (ver 3D e movimento).
- Cada mockup é entregue em versão celular e desktop.

**Bilíngue: português e inglês**

- Português como idioma padrão e inglês em /en, com seletor de idioma no topo.
- Textos fixos da interface em arquivos de tradução; projetos e serviços cadastrados nos dois idiomas pelo painel.
- URLs traduzidas e marcação hreflang, para o Google mostrar a versão certa a cada visitante.
- O formulário registra o idioma do pedido, para a resposta sair na mesma língua.

**Segurança**

- HTTPS obrigatório e cabeçalhos de segurança (CSP, HSTS).
- Formulário com validação no servidor, limite de envios por IP e captcha invisível (Cloudflare Turnstile).
- Fotos enviadas no formulário: só imagens, tamanho máximo, nome trocado e armazenamento fora da pasta pública.
- Painel administrativo com login em dois fatores e bloqueio após tentativas erradas.
- Dados dos pedidos tratados conforme a LGPD: aviso de privacidade, consentimento no formulário e acesso restrito.
- Dependências com alerta automático de vulnerabilidade (Dependabot) e análise no CI.
- Senhas e chaves em variáveis de ambiente, nunca no repositório, e backups automáticos do banco e das fotos.

## Stack

A stack escolhida é a opção A, com Laravel. Laravel e Spring chegam ao mesmo nível de segurança, e o Laravel entrega o painel pronto num repositório só. A opção A junta painel administrativo pronto para cadastrar projetos com o melhor ecossistema de 3D no front, num repositório só.

| Opção | Composição | A favor | Contra |
| --- | --- | --- | --- |
| A (escolhida) | Laravel + Inertia (com SSR) + React + TypeScript + Tailwind + Filament + React Three Fiber | PHP no back, painel pronto para projetos e pedidos, formulário, e-mail e tradução nativos, um repositório só | Precisa de hospedagem com PHP e Node para o SSR |
| D (descartada) | Spring Boot + Spring Security (API) + Next.js + React Three Fiber + painel próprio | Spring Security muito completo, tipagem forte, testes de arquitetura com ArchUnit | Sem painel pronto como o Filament, dois serviços para hospedar, mais código para o mesmo resultado |
| B | Next.js ou Astro + CMS headless (Payload ou Sanity) | SEO e performance excelentes, 3D nativo | Sai do PHP e do Java, dois serviços para manter |
| C | WordPress com tema próprio | Edição de conteúdo muito fácil | 3D customizado e arquitetura limpa ficam difíceis |

Na opção A, o Filament vira o painel onde o responsável cadastra projetos, fotos e serviços e acompanha os pedidos de orçamento, sem mexer em código.

## Guidelines de arquitetura

As regras ficam escritas no código e são verificadas por ferramentas: se uma pessoa ou o Claude Code quebrar uma delas, o build falha. O desenho abaixo segue a stack escolhida, com Laravel.

*Diagrama: As dependências apontam para dentro: o domínio não conhece o framework (camadas do backend e do frontend)*

Backend · Laravel\
Frontend · React\
implementa as interfaces do domínio\
Interface · Controllers HTTP finos e painel Filament · Recebem, chamam um caso de uso, respondem\
Aplicação · Um caso de uso por ação do sistema · Ex.: EnviarPedidoDeOrcamento, ListarProjetos\
Domínio · Projeto, Serviço, PedidoDeOrcamento e regras · PHP puro, sem nada do Laravel\
Infraestrutura · Eloquent, envio de e-mail e WhatsApp, fotos · Troca de fornecedor sem tocar no domínio\
Páginas (Inertia) · Home, Serviço, Projetos, Orçamento · Só montam seções com os dados do backend\
Seções · Hero, Serviços, Projetos, convite ao orçamento · Reutilizáveis entre páginas\
Componentes de UI · Botão, card, campo · Sem regra de negócio\
Cenas 3D · Carregadas sob · demanda, opcionais\
Tokens de design · Cores, tipos e espaços do design system · Nenhuma cor ou medida solta no código

| Regra | Como o projeto garante |
| --- | --- |
| O domínio não importa nada do Laravel | Testes de arquitetura do Pest e deptrac quebram o build |
| Controllers só chamam casos de uso | Testes de arquitetura do Pest |
| Tipos e erros pegos antes de rodar | PHPStan no nível máximo e TypeScript em modo strict |
| O front respeita as camadas (página, seção, UI) | ESLint com eslint-plugin-boundaries |
| Nenhuma cor ou medida fora dos tokens | Regra de lint que bloqueia cores e medidas soltas |
| Textos e projetos vêm do painel, não do componente | Revisão guiada pelo CLAUDE.md |
| Performance dentro da meta | Lighthouse CI no pipeline |
| Toda decisão importante fica registrada | Um ADR por decisão em docs/adr |

**Como o Claude Code entra nisso:**

- **CLAUDE.md na raiz** com visão do projeto, stack, regras e comandos. Arquivos menores por pasta (domínio, front) com as regras locais.
- **Hooks** que rodam lint e testes depois de cada alteração, para o erro aparecer na hora.
- **Skills** para tarefas repetidas, como "novo caso de uso" e "nova seção", sempre no mesmo padrão.
- **CI** que bloqueia o merge se qualquer verificação falhar.

## Roadmap

O projeto anda em cinco fases curtas, e cada uma termina em algo que dá para abrir e testar.

*Diagrama: Cada fase só começa quando a anterior passa no teste (roadmap · 5 fases e 4 critérios)*

Fase 0 · Fundação (agora) · Brief, design system, mockups da home e do formulário de orçamento · Stack decidida e repositório inicial com CLAUDE.md, regras e verificações\
Avança quando: mockups e identidade aprovados\
Fase 1 · MVP navegável · Home e formulário de orçamento funcionando, com envio por e-mail e WhatsApp · Conteúdo e imagens provisórios\
Avança quando: testado por algumas pessoas reais no celular\
Fase 2 · Portfólio · Painel para cadastrar projetos, serviços e acompanhar pedidos · Lista de projetos com filtro e página de cada projeto\
Avança quando: primeiras obras reais cadastradas\
Fase 3 · 3D e movimento · Estrutura 3D no hero e um modelo por frente de serviço · Versão com imagem ou vídeo para celular fraco e para quem reduz movimento\
Avança quando: performance dentro da meta\
Fase 4 · Lançamento · Fotos oficiais das obras, SEO, analytics · Domínio e hospedagem definitivos

A fase 0 é feita aqui, nesta conversa. O que sai dela vira o repositório inicial que o Claude Code abre no PhpStorm.

## Decisões em aberto

**Já definido:**

- Stack: Laravel + Inertia + React + Filament (opção A).
- Região atendida: Paraná e São Paulo, por enquanto.
- Idiomas: português e inglês.
- Site totalmente responsivo, pensado primeiro para o celular.
- Material disponível: modelos 3D do SketchUp e fotos das obras.
- Logo: pronta, com versões vetoriais no design system GRS.
- Domínio e hospedagem: escolhidos depois que o site estiver pronto.

**Em aberto:**

- [ ] Canais oficiais: WhatsApp, e-mail e Instagram, em criação.
- [ ] Serviços: definir a prioridade entre os cinco e confirmar os clientes típicos de cada um.
- [ ] Prazo de retorno do orçamento que dá para prometer.
- [ ] Quais obras entram primeiro no portfólio, e quais delas têm modelo 3D.
