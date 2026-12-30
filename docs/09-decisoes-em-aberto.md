# Decisões em aberto

Quando uma destas for decidida, atualize aqui, troque os marcadores no código e, se for decisão técnica, escreva um ADR.

## Dados da empresa (dependem do cliente)

- [ ] **WhatsApp oficial** → `GRS_WHATSAPP` no `.env` e marcador `[WhatsApp]` no rodapé. Sem ele, os botões abrem o WhatsApp sem destinatário: não pode ir ao ar assim.
- [ ] **E-mail oficial**, que aparece no rodapé → `GRS_EMAIL_CONTATO` e marcador `[e-mail]`. O que recebe os pedidos pode ser outro → `GRS_EMAIL_PEDIDOS`.
- [ ] **Instagram e outras redes** (o mockup mostra Instagram, Facebook, YouTube e LinkedIn: confirmar quais existem). O "Siga-nos" fica fora do rodapé até lá.
- [ ] **Prazo de retorno do orçamento** que dá para prometer → marcador `[prazo]` no orçamento e na confirmação.
- [ ] **Obras reais** para o portfólio: nome, cidade, ano, fotos, se há modelo 3D. As fotos atuais de `resources/images/obras` e os textos `[Nome da obra]`, `[Cidade]`, `[Ano]` são ilustrativos e não podem ir ao ar.
- [ ] **Prioridade entre os 5 serviços** e clientes típicos de cada um (hoje a quadra está em destaque).
- [ ] **Números reais** para a faixa de credibilidade (obras entregues, anos, cidades). Sem eles, a faixa não aparece.
- [ ] **Revisão do inglês** de `docs/08-conteudo.md`.
- [ ] **Texto da política de privacidade** (`lang/*/privacidade.php`), que está no ar como provisório, com aviso no topo. Falta o cliente:
  - preencher `[CNPJ]`, `[nome do responsável]` e `[empresas contratadas]` (hospedagem e e-mail, fase 4);
  - confirmar que os dados não são vendidos nem usados para propaganda, e o prazo de 24 meses;
  - depois da revisão, tirar o aviso.
- [ ] **Apagar pedidos depois de 24 meses** (`grs:limpar-pedidos-antigos`): a política promete, mas o comando ainda não existe nem está em uma fase. O site não pode ir ao ar sem ele. Sugestão: fase 2.

## Produto

- [ ] **"Projetos" e "Galeria" no menu**: o mockup tem os dois. Sugestão: "Projetos" leva à lista de obras e "Galeria" é a mesma lista em modo só fotos, ou sai do menu. Decidir com o cliente na fase 2.
- [ ] **Item do menu marcado na seção em que a pessoa está** (pedido em 30/12/2026, próximo a fazer): ao ir de "Início" para "A empresa", "Serviços" ou "Projetos", a marca laranja do menu deve passar para o item escolhido, para ficar claro que a pessoa chegou ao lugar certo. Hoje essas opções levam a partes da home, e "Início" continua marcado.
- [ ] **Cor do botão flutuante de WhatsApp**: hoje laranja (`accent`), coerente com a marca. A referência do cliente usa verde. Laranja até o cliente pedir o contrário.
- [ ] **Envio automático pelo WhatsApp**: no MVP, a GRS recebe o pedido por e-mail e o visitante continua a conversa por um link `wa.me`. Mandar mensagem automática exige a API oficial do WhatsApp Business (custo e aprovação da Meta). Reavaliar depois do lançamento.
- [ ] **Hero: carrossel ou cena 3D** (fase 3). O carrossel de fotos, aprovado em dezembro de 2026, ocupa o lugar onde a fase 3 previa a estrutura 3D que se monta com a rolagem. Decidir se a cena substitui o carrossel, vira um dos quadros ou vai para outra seção.
- [ ] **Fotos oficiais do carrossel**: quatro, na horizontal e com pelo menos 2400px de largura. As atuais têm 2688px, mas foram geradas por IA (Gemini, 27/12/2026) e servem só de ilustração.

- [ ] **Perguntas de cada serviço no orçamento** (`PerguntasDoServico`): as opções são propostas. A GRS precisa confirmar se oferece todas, principalmente alumínio, piso de proteção, mezanino e venda só do material.

## Técnico (decidir na fase indicada, com ADR)

- [ ] Pacote de campos traduzíveis para o painel (fase 2).
- [ ] Pacote de fotos e conversões do painel (fase 2).
- [ ] Analytics: fornecedor e se usa cookies (fase 4).
- [ ] Hospedagem e deploy: precisa de PHP 8.4, Node para o SSR, MySQL e HTTPS (fase 4).
- [ ] Domínio e e-mail do domínio (fase 4).
- [ ] **Retirar a exceção do `openspout`** (GHSA-84qc-g7hh-cwgg) de `config.audit.ignore` no `composer.json` quando o Filament aceitar o `openspout` 5. A falha é ao ler XLSX ou ODS, coisa que o site não faz. Enquanto a exceção existir, **não use a importação de planilhas** no painel; exportar não é afetado. Aprovada em 24/12/2026.
