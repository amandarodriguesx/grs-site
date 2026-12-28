# Plano da fase 0b: fundação no código

Resultado: `sail up -d` sobe tudo, `/` mostra a página provisória com a marca, `/admin` pede login com dois fatores, e as verificações locais e o CI passam.

## Onde proponho sair do roadmap

- **ESLint:** o starter kit atual trocou ESLint e Vite por Vite+ e Oxlint. Volto para Vite 8 e ESLint 10 puros, porque `tooling/eslint/grs-rules.js`, o hook e o CI dependem do ESLint. Registro no ADR 0009.
- **Pest:** o kit agora vem com PHPUnit. Troco por Pest 5, que os testes de arquitetura exigem, e registro a suíte `tests/Arch` no `phpunit.xml`.
- **Pasta temporária fora do repositório:** crio o esqueleto no diretório temporário da sessão e copio só o que fica. Assim não preciso apagar `_skeleton/` (`rm -rf` é bloqueado aqui).
- **`.env` fica com você:** não posso editá-lo. Preparo o `.env.example` e, na etapa 2, peço que você rode a cópia e o `key:generate`.
- **Testes em SQLite na memória:** o instalador do Sail aponta os testes para MySQL, mas o CI não tem MySQL. Desfaço essa troca.

## Etapas

1. **Esqueleto:** crio o Laravel e rodo `sail:install` (PHP 8.4, MySQL, Redis, Mailpit) na pasta temporária. Copio sem sobrescrever o kit e junto `.gitignore` e `.editorconfig`.
2. **Ambiente:** `.env.example` com pt_BR, fuso de São Paulo, Mailpit e as chaves vazias da GRS e do Turnstile. Subo os contêineres.
3. **Limpeza:** ficam de fora Fortify, passkeys, cadastro, login, dashboard, configurações, shadcn e o tema de cores. O model `User` fica.
4. **Backend:** Larastan, deptrac, Pest e os scripts do `composer.json`. Pastas das camadas com `.gitkeep`.
5. **Front:** ESLint com as regras da GRS, TypeScript com `noUncheckedIndexedAccess`, Vitest e os scripts do `package.json`. O `check` gera antes as rotas do Wayfinder, que não vão para o Git.
6. **Estilos:** Tailwind com os tokens, fontes do Google no `app.blade.php`, foco laranja global e favicon da GRS.
7. **Painel:** Filament 5 em `/admin`, tema escuro, logo e laranja da marca, sem cadastro. MFA por aplicativo obrigatório, bloqueio de 15 minutos após 5 erros e o comando `grs:criar-admin`.
8. **Página provisória em `/`:** só wordmark, título e botão primário, com textos em `lang/pt_BR`. É o passo 10 do roadmap e serve para provar tokens, fontes e SSR. Nenhuma tela do mockup entra.
9. **Conferência:** `sail composer check`, `sail npm run check`, HTML vindo do SSR, login com MFA, e a página em 390px e 1440px.
10. **Entrega:** commits pequenos no branch `fase-0b` e pull request, para o CI rodar antes de chegar à `main`. O merge é seu.

Testes novos: a página inicial responde, `/admin` exige login e MFA, não existe rota de cadastro, `grs:criar-admin` funciona, o bloqueio de login funciona, e o `Button` renderiza.

## Fora desta fase

- Rotas em inglês, `useT()` e telas do mockup: fase 1.
- CSP e cabeçalhos de segurança: `docs/04-seguranca.md` pede desde a primeira versão, mas nenhuma etapa do roadmap os cria. Sugiro incluir na fase 1.
- A pasta `.idea/` continua fora dos commits.

## Riscos

- Algum plugin pode não aceitar ESLint 10, ou algum pacote não aceitar Pest 5. Nesse caso uso a versão anterior (9 ou 4) e aviso, sem afrouxar regra.
