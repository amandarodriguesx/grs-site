# Fotos

Todas as fotos desta pasta foram geradas para referência visual e **não podem ir ao ar como obras da GRS**. Na fase 4, troque por fotos reais com o mesmo enquadramento (noite, luz quente, aço aparente).

| Arquivo | Onde aparece | Proporção |
| --- | --- | --- |
| `hero/hero-quadra.jpg` | Segunda foto do carrossel do hero (quadra coberta à noite). As outras são `sobre/sobre-skate.jpg` (a primeira), `servicos/estrutura.jpg` e `obras/quadra.jpg` | tela cheia, foco à direita |
| `servicos/{quadra,skate,parkour,estrutura,laser}.jpg` | Cards de serviço | 4:3 a 16:9, recortada pelo card |
| `sobre/sobre-skate.jpg` | Bloco Sobre a GRS, com recorte inclinado | 3:2, atleta no terço direito |
| `obras/{quadra,skate,estrutura}.jpg` | Cards de obras entregues | 4:3 |

Originais em até 1600px de largura. O Vite gera AVIF, WebP e tamanhos menores: importe com `?w=640;1200&format=avif;webp;jpg&as=picture` e monte com `montarFoto()` (ADR 0012).
