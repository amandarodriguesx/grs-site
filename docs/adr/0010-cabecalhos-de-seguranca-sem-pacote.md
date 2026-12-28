# 0010 — Cabeçalhos de segurança e CSP num middleware próprio

- **Status:** proposta
- **Data:** 2026-12-27

## Contexto

`docs/04-seguranca.md` pede CSP com `nonce` e outros cabeçalhos desde a primeira versão, e sugeria o pacote `spatie/laravel-csp`. O Laravel já gera o `nonce` e o coloca nas tags do Vite, e o Inertia aceita o mesmo `nonce` para os estilos que cria. O painel Filament precisa de permissões que o site público não precisa.

## Decisão

- O middleware `CabecalhosDeSeguranca` monta todos os cabeçalhos, sem pacote.
- Há duas políticas: uma restrita para o site, sem `unsafe-inline` nem `unsafe-eval`, e uma mais aberta para `/admin`.
- A CSP fica em modo relatório até a fase 4. Os relatórios aparecem no console do navegador; não há endereço que os receba.

## Consequências

- Uma dependência a menos, e a política inteira num arquivo só.
- Cada serviço externo novo (analytics, mapas) exige mudar o middleware.
- No site, script e estilo escritos no HTML precisam do `nonce`. `style=""` nas tags é bloqueado, o que combina com a regra do ESLint. As cenas 3D da fase 3 vão exigir rever esse ponto.
- O avatar padrão do Filament vem de `ui-avatars.com`, liberado só no painel.

## Alternativas consideradas

- **`spatie/laravel-csp`:** bom para muitas políticas, mas aqui faria o mesmo que cerca de 100 linhas nossas, e os outros cabeçalhos continuariam por nossa conta.
- **Cabeçalhos no servidor web:** a hospedagem só será escolhida na fase 4, e o `nonce` precisa mudar a cada resposta.
