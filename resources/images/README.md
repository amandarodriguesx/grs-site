# Fotos

Todas as fotos desta pasta foram geradas para referência visual e **não podem ir ao ar como obras da GRS**. Na fase 4, troque por fotos reais com o mesmo enquadramento (noite, luz quente, aço aparente).

| Arquivo | Onde aparece | Proporção |
| --- | --- | --- |
| `hero/hero-skate.jpg` | Primeira foto do carrossel do hero (salto na rampa) | 16:9, 2688px, foco à direita |
| `hero/hero-{quadra,estrutura,condominio}.jpg` | As outras três fotos do carrossel, nesta ordem | 16:9, 2688px, foco à direita |
| `servicos/{quadra,skate,parkour,estrutura,laser}.jpg` | Cards de serviço | 4:3 a 16:9, recortada pelo card |
| `sobre/sobre-skate.jpg` | Bloco Sobre a GRS, com recorte inclinado | 3:2, atleta no terço direito |
| `obras/{quadra,skate,estrutura}.jpg` | Cards de obras entregues | 4:3 |

Originais com 1200 a 1672px de largura; as do carrossel, com 2688px. O Vite gera AVIF, WebP e tamanhos menores: importe com `?w=640;1200&format=avif;webp;jpg&as=picture` e monte com `montarFoto()` (ADR 0012).
