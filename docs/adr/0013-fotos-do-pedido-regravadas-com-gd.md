# 0013 — Fotos do pedido regravadas com o GD do PHP

- **Status:** proposta
- **Data:** 2026-12-29

## Contexto

O visitante manda até 5 fotos de até 8 MB. Elas trazem metadados (como o GPS da casa da pessoa), podem estar deitadas, não cabem num e-mail comum e podem esconder conteúdo malicioso.

## Decisão

- Cada foto é lida pelo conteúdo (JPG, PNG ou WebP) e **regravada do zero em JPG** pela classe `RegravadorDeFoto`, com o GD, que já vem no PHP. Nenhum pacote novo.
- Ela é reduzida para caber em 2000 × 2000px, girada pela orientação do EXIF e gravada com qualidade 82, sem metadados. O original não é guardado.
- Limite de **50 megapixels**, conferido antes de abrir a imagem: cabe a foto de 48 MP dos celulares, e um arquivo pequeno não vira uma imagem gigante na memória.
- As fotos ficam no disco privado `pedidos`, uma pasta por pedido, com nome UUID. Se o pedido não for gravado, elas são apagadas.
- O tratamento é feito durante o envio, e não na fila, para a pessoa saber na hora que uma foto não serve.

## Consequências

- As cinco fotos juntas ficam com poucos MB e cabem no e-mail.
- Abrir 50 megapixels usa cerca de 200 MB de memória. A hospedagem (fase 4) precisa de `memory_limit` de 512 MB, `upload_max_filesize` de 8 MB e `post_max_size` de 45 MB ou mais.
- Transparência vira branco, e WebP animado é recusado.

## Alternativas consideradas

- **`intervention/image`:** API mais agradável, mas uma dependência a mais para cerca de 100 linhas.
- **Imagick:** aceita HEIC, mas abre dezenas de formatos com histórico de falhas de segurança. O iPhone já converte para JPG quando o campo pede só JPG, PNG e WebP.
- **Guardar o original:** manteria o GPS e o risco no servidor.
