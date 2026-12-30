# Textos aprovados

Os textos em português são os dos mockups aprovados. O inglês é uma proposta de tradução e precisa da revisão do cliente antes do lançamento. Estes textos vão para `lang/pt_BR/*.php` e `lang/en/*.php`, nunca direto nos componentes.

Marcadores entre colchetes (`[prazo]`, `[WhatsApp]`, `[Cidade]`) são dados que ainda não existem: veja `docs/09-decisoes-em-aberto.md`.

## Topo e rodapé (`layout.php`)

| Chave | PT | EN |
| --- | --- | --- |
| nav.inicio | Início | Home |
| nav.empresa | A empresa | About |
| nav.servicos | Serviços | Services |
| nav.projetos | Projetos | Projects |
| nav.galeria | Galeria | Gallery |
| nav.contato | Contato | Contact |
| nav.pular (só no teclado) | Pular para o conteúdo | Skip to content |
| nav.abrir_menu / nav.fechar_menu (leitor de tela) | Abrir menu / Fechar menu | Open menu / Close menu |
| cta.orcamento | Solicitar orçamento | Request a quote |
| cta.whatsapp | Falar no WhatsApp | Chat on WhatsApp |
| footer.regiao | Paraná e São Paulo | Paraná and São Paulo, Brazil |
| footer.siga | Siga-nos | Follow us |
| footer.direitos | © :ano GRS Indústria Metalúrgica | © :ano GRS Indústria Metalúrgica |
| footer.privacidade | Política de privacidade | Privacy policy |
| cta_final.titulo | Tem uma obra em mente? / Peça seu orçamento | Have a project in mind? / Get your quote |

## Home (`home.php`)

Título e descrição da página, nomes e `alt` das fotos são propostas, a revisar pelo cliente.

| Chave | PT | EN |
| --- | --- | --- |
| meta.titulo | GRS Indústria Metalúrgica · Estruturas metálicas e quadras | GRS Indústria Metalúrgica · Steel structures and sports courts |
| meta.descricao | Quadras, pistas de skate, academias de parkour, estruturas metálicas e corte a laser, do projeto à entrega, no Paraná e em São Paulo. | Sports courts, skate parks, parkour gyms, steel structures and laser cutting, from design to delivery, across Paraná and São Paulo, Brazil. |
| hero.fotos (carrossel) | Pistas de skate · Quadras · Estruturas metálicas · Condomínios | Skate parks · Courts · Steel structures · Residential complexes |
| hero.mostrar_foto (leitor de tela) | Mostrar foto :n: :nome | Show photo :n: :nome |
| hero.titulo | Soluções completas / para grandes projetos | Complete solutions / for major projects |
| hero.linha1 | Estruturas metálicas · Esportes · Lazer | Steel structures · Sports · Leisure |
| hero.linha2 | Qualidade em cada detalhe, no Paraná e em São Paulo. | Quality in every detail, across Paraná and São Paulo. |
| hero.secundario | Conheça nossos serviços | Explore our services |
| servicos.rotulo | Nossos serviços | Our services |
| servicos.titulo | Soluções em aço, / do projeto à entrega | Steel solutions, / from design to delivery |
| servicos.texto | Cinco frentes de trabalho com equipe própria: projetamos, fabricamos e montamos cada estrutura sob medida. | Five lines of work with our own team: we design, fabricate and install every structure to measure. |
| servicos.saiba_mais | Saiba mais | Learn more |
| sobre.rotulo | Sobre a GRS | About GRS |
| sobre.titulo | Tradição, inovação / e compromisso | Tradition, innovation / and commitment |
| sobre.texto | A GRS Indústria Metalúrgica fabrica e monta estruturas metálicas e desenvolve equipamentos esportivos e de lazer, unindo engenharia e bem-estar. | GRS Indústria Metalúrgica fabricates and installs steel structures and builds sports and leisure equipment, bringing engineering and well-being together. |
| sobre.qualidade | Qualidade / em cada detalhe | Quality / in every detail |
| sobre.tecnologia | Tecnologia / corte a laser e dobra de precisão | Technology / precision laser cutting and bending |
| sobre.parceria | Parceria / de longo prazo | Partnership / for the long term |
| sobre.frase | Transformando / espaços em / experiências | Turning / spaces into / experiences |
| obras.titulo | Obras / entregues | Delivered / projects |
| obras.filtro_todas | Todas | All |
| obras.categorias (filtro / ficha) | Quadras / Quadra · Skate · Parkour · Estruturas / Estrutura · Laser | Courts / Court · Skate · Parkour · Structures / Structure · Laser |
| obras.filtrar (leitor de tela) | Filtrar por serviço | Filter by service |
| obras.sem_nome, sem_cidade, sem_ano | [Nome da obra] · [Cidade] · [Ano] | [Project name] · [City] · [Year] |
| obras.ver_galeria | Ver galeria completa | View full gallery |
| processo.titulo | Como / trabalhamos | How / we work |
| processo.1 | Contato — Você conta o que precisa pelo formulário ou pelo WhatsApp, com fotos e medidas se tiver. | Contact — Tell us what you need through the form or WhatsApp, with photos and measurements if you have them. |
| processo.2 | Projeto e orçamento — Visitamos a obra quando é preciso e enviamos o projeto com o orçamento detalhado. | Design and quote — We visit the site when needed and send the design with a detailed quote. |
| processo.3 | Fabricação — As peças são cortadas, dobradas e soldadas sob medida para a sua obra. | Fabrication — Parts are cut, bent and welded to measure for your project. |
| processo.4 | Montagem e entrega — Nossa equipe monta no local e entrega a obra pronta para uso. | Installation and handover — Our team installs on site and hands over a project ready to use. |

## Serviços (conteúdo inicial do banco)

| Slug PT / EN | Título PT | Descrição PT | Título EN | Descrição EN |
| --- | --- | --- | --- | --- |
| quadras-de-futebol-sintetico / synthetic-turf-football-courts | Quadras de / futebol sintético | Projetos completos, do piso à cobertura, com alambrado e iluminação. | Synthetic turf / football courts | Complete projects, from the turf to the roof, with fencing and lighting. |
| pistas-de-skate / skate-parks | Pistas de / skate | Estrutura metálica com chapa Skatelite ou resinada. | Skate / parks | Steel structure with Skatelite or resin-coated panels. |
| academias-de-parkour / parkour-gyms | Academias de / parkour | Superação e movimento num só lugar. | Parkour / gyms | Challenge and movement in one place. |
| estruturas-metalicas / steel-structures | Estruturas / metálicas | Qualidade e resistência para o seu projeto. | Steel / structures | Quality and strength for your project. |
| corte-a-laser-e-dobra / laser-cutting-and-bending | Corte a laser e / dobra de chapa | Precisão e acabamento em peças sob medida. | Laser cutting / and sheet bending | Precision and finish in custom-made parts. |

Fotos: `resources/images/servicos/{quadra,skate,parkour,estrutura,laser}.jpg` (ilustrativas). Ícones: use o equivalente mais próximo do lucide aos ícones desenhados em `design/mockups/source/Main.dc.html`, com traço de 1,5.

## Orçamento (`orcamento.php`)

| Chave | PT | EN |
| --- | --- | --- |
| titulo | Conte sobre a sua obra | Tell us about your project |
| rotulo | Orçamento online | Online quote |
| texto | Três passos rápidos. Com essas informações, montamos uma proposta sob medida. | Three quick steps. With this information we put together a tailored proposal. |
| prazo_resposta | Resposta em até [prazo], pelo WhatsApp ou e-mail. | Reply within [prazo], by WhatsApp or email. |
| regiao | Atendemos todo o Paraná e São Paulo. | We serve all of Paraná and São Paulo. |
| prefere_conversar | Prefere conversar? Fale no WhatsApp. | Prefer to talk? Message us on WhatsApp. |
| passo | Passo :n de 3 · :nome | Step :n of 3 · :nome |
| passo1.titulo | Qual serviço você precisa? | Which service do you need? |
| passo1.erro | Escolha um serviço para continuar. | Choose a service to continue. |
| passo2.titulo | Detalhes da obra | Project details |
| campo.cidade | Cidade e estado (ex.: Curitiba, PR) | City and state (e.g. Curitiba, PR) |
| campo.prazo | Prazo desejado: O quanto antes · Em 1 a 3 meses · Mais de 3 meses · Ainda sem data | Desired timeline: As soon as possible · In 1 to 3 months · More than 3 months · No date yet |
| campo.medidas | Medidas aproximadas (se souber) — ex.: Quadra de 20 x 40 m | Approximate size (if known) — e.g. 20 x 40 m court |
| campo.descricao | Conte o que você precisa | Tell us what you need |
| campo.fotos | Enviar fotos do local — Opcional. Até 5 imagens, JPG ou PNG. | Upload photos of the site — Optional. Up to 5 images, JPG or PNG. |
| passo3.titulo | Como falamos com você? | How can we reach you? |
| campo.nome | Nome — erro: Informe seu nome. | Name — error: Please enter your name. |
| campo.whatsapp | WhatsApp — erro: Informe um WhatsApp com DDD. | WhatsApp — error: Please enter a WhatsApp number with area code. |
| exemplos dentro dos campos | (41) 90000-0000 · voce@email.com | (41) 90000-0000 · you@email.com |
| campo.email | E-mail (opcional) | Email (optional) |
| consentimento | Autorizo a GRS a usar estes dados para responder ao meu pedido, conforme a política de privacidade. — erro: Precisamos da sua autorização para responder. | I authorize GRS to use this information to reply to my request, under the privacy policy. — error: We need your permission to reply. |
| confirmacao.titulo | Pedido recebido | Request received |
| confirmacao.texto | Obrigado, :nome. Vamos analisar o pedido de :servico e responder em até [prazo] pelo WhatsApp. | Thank you, :nome. We will review your :servico request and reply within [prazo] on WhatsApp. |
| confirmacao.whatsapp | Continuar no WhatsApp | Continue on WhatsApp |
| voltar_site | Voltar ao site | Back to the site |
| voltar | Voltar | Back |
| continuar / enviar | Continuar / Enviar pedido | Continue / Send request |
| servicos (passo 1) | Quadra de futebol sintético · Pista de skate · Academia de parkour · Estrutura metálica · Corte a laser e dobra | Synthetic turf football court · Skate park · Parkour gym · Steel structure · Laser cutting and bending |
| mais_detalhes | Quero detalhar mais (opcional) | Add more details (optional) |
| confirmacao.mensagem (WhatsApp) | Olá! Sou :nome e enviei um pedido de orçamento pelo site. + serviço, cidade e medidas | Hello! I am :nome and I sent a quote request through the website. + service, city and size |

O inglês dos serviços, o título e a descrição da página, "Quero detalhar mais" e a mensagem do WhatsApp são propostas, a revisar pelo cliente.

## Perguntas por serviço (`especificacoes.php`)

Pedidas em 29/12/2026, depois do mockup. Todas opcionais, no passo 2, recolhidas em "Quero detalhar mais (opcional)" / "Add more details (optional)". Os textos nas duas línguas são propostas e ficam em `lang/{pt_BR,en}/especificacoes.php`; quais perguntas cada serviço tem fica em `App\Domain\Orcamento\PerguntasDoServico`.

## Privacidade (`privacidade.php`)

Texto provisório nas duas línguas, só em `lang/{pt_BR,en}/privacidade.php`, a revisar pelo cliente antes do lançamento. Descreve o que o site faz hoje: mudou o que ele coleta, guarda ou envia a outro serviço, o texto muda junto.
