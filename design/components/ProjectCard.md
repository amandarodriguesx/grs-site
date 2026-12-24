# ProjectCard

Card de um projeto na grade do portfólio: foto, ficha técnica curta e nome, levando para a página do projeto.

**O que o consumidor fornece:** a foto (`<img>` com `alt` descrevendo a obra), a categoria, a cidade, o ano, o nome do projeto e o link da página.

**Estrutura:** `a.grs-card` contendo `div.grs-card__media` com a imagem, um `grs-eyebrow` com a ficha técnica e `h3.grs-card__title` com o nome.

**Comportamento:** no hover ou foco, a foto aproxima levemente e uma linha de luz laranja acende na base da imagem. Com "reduzir movimento" ativo, só a linha aparece, sem animação.

**Quando usar**
- Na grade de projetos, em 1 coluna no celular, 2 no tablet e 3 no desktop.
- Nos projetos em destaque da home.

**Faça**
- Use fotos reais da obra em proporção 4:3, com tratamento escuro e alto contraste.
- Escreva a ficha técnica como "Categoria · Cidade · Ano".
- Mantenha o nome do projeto em até duas linhas.

**Não faça**
- Não coloque texto sobre a foto: a ficha e o nome ficam abaixo dela.
- Não use imagem de banco de imagens.
