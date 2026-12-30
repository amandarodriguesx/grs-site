# Ambiente de desenvolvimento (Docker)

O projeto roda em contêineres pelo Laravel Sail: PHP, MySQL, Redis e Mailpit ficam iguais em qualquer máquina e parecidos com o servidor. Você não precisa do PHP do XAMPP. Por quê: `docs/adr/0004-ambiente-docker.md`.

## No Windows (uma vez só)

1. **Desligue o XAMPP** (Apache e MySQL), ou ele vai disputar as portas 80 e 3306 com o Docker. Pode manter instalado.
2. **Instale o WSL2 com Ubuntu.** No PowerShell como administrador:
   ```powershell
   wsl --install -d Ubuntu
   ```
   Reinicie, abra o Ubuntu e crie usuário e senha.
3. **Instale o Docker Desktop** (https://www.docker.com/products/docker-desktop/). Em *Settings → General*, marque "Use the WSL 2 based engine". Em *Settings → Resources → WSL integration*, ligue o Ubuntu.
4. **Configure o Git dentro do Ubuntu:**
   ```bash
   sudo apt update && sudo apt install -y git unzip
   git config --global user.name "Seu Nome"
   git config --global user.email "voce@email.com"
   ```
5. **Instale o Claude Code dentro do Ubuntu** (https://docs.claude.com/en/docs/claude-code/overview) e faça login.
6. **Clone o projeto dentro do Ubuntu**, não em `C:\`. Assim o Docker fica rápido:
   ```bash
   mkdir -p ~/projetos && cd ~/projetos
   git clone https://github.com/SEU_USUARIO/grs-site.git
   cd grs-site
   ```

## No PhpStorm

- *File → Open* e escolha `\\wsl$\Ubuntu\home\SEU_USUARIO\projetos\grs-site`. O PhpStorm reconhece que é um projeto no WSL.
- Terminal: *Settings → Tools → Terminal → Shell path* = `wsl.exe -d Ubuntu`. O Claude Code roda nesse terminal.
- PHP: *Settings → PHP → CLI Interpreter → + → From Docker, Vagrant...* → *Docker Compose*, serviço `laravel.test`. Assim o PhpStorm usa o PHP do contêiner para autocompletar, rodar testes e o PHPStan.
- Plugin recomendado: **Laravel Idea**. O plugin do Claude Code para JetBrains também ajuda a ver as mudanças no editor.

## Primeira vez no projeto

A fase 0 do roadmap cria o Laravel e o `compose.yaml`. Depois dela:

```bash
cp .env.example .env
docker run --rm -u "$(id -u):$(id -g)" -v "$(pwd):/var/www/html" -w /var/www/html \
  laravelsail/php84-composer:latest composer install --ignore-platform-reqs
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate --seed
./vendor/bin/sail npm install
./vendor/bin/sail npm run dev
```

Crie o atalho `sail` (uma vez): `echo "alias sail='./vendor/bin/sail'" >> ~/.bashrc && source ~/.bashrc`.

## Endereços

| O quê | Onde |
| --- | --- |
| Site | http://localhost |
| Painel | http://localhost/admin |
| E-mails de teste (Mailpit) | http://localhost:8025 |
| MySQL (para o PhpStorm) | `localhost:3306`, usuário e senha do `.env` |

## Fila

O serviço `fila` do `compose.yaml` sobe junto com o `sail up -d` e manda os e-mails dos pedidos de orçamento. Se um e-mail não chegar ao Mailpit, veja `sail logs fila` e `sail artisan queue:failed`.

Depois de mudar um modelo de e-mail em `resources/views/emails`, rode `sail artisan view:clear`: sem isso, a versão em texto puro pode sair com o modelo antigo. O deploy (fase 4) também precisa desse comando.

## Problemas comuns

- **"port is already allocated"**: algo usa a porta 80 ou 3306, quase sempre o XAMPP. Feche-o ou mude `APP_PORT` e `FORWARD_DB_PORT` no `.env`.
- **Tudo muito lento**: o projeto está em `/mnt/c/...`. Clone de novo dentro de `~/`.
- **Permissão negada em `storage/`**: `sail exec laravel.test chmod -R ug+rw storage bootstrap/cache`.
