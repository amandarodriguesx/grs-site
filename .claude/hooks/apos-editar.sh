#!/usr/bin/env bash
# Roda depois de cada edição do Claude Code: formata o PHP com Pint, passa o ESLint no TS/TSX
# e regenera o CSS dos tokens quando o JSON muda. Se algo falhar, devolve o erro ao Claude (exit 2)
# para ele corrigir na hora. Antes da fase 0b (sem Sail) ou com os contêineres parados, não faz nada.
set -u

input="$(cat)"
file="$(printf '%s' "$input" | grep -o '"file_path"[[:space:]]*:[[:space:]]*"[^"]*"' | head -1 | sed 's/.*"\([^"]*\)"$/\1/')"
[ -z "$file" ] && exit 0

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
sail="./vendor/bin/sail"
[ -x "$sail" ] || exit 0
"$sail" ps --status running --services 2>/dev/null | grep -q '^laravel.test$' || exit 0

rel="${file#"$PWD"/}"

case "$rel" in
  *.php)
    if ! out="$("$sail" bin pint "$rel" 2>&1)"; then
      printf 'Pint falhou em %s:\n%s\n' "$rel" "$out" >&2
      exit 2
    fi
    ;;
  resources/js/*.ts | resources/js/*.tsx)
    if ! out="$("$sail" npx eslint --fix --max-warnings=0 "$rel" 2>&1)"; then
      printf 'ESLint encontrou problemas em %s (corrija antes de seguir):\n%s\n' "$rel" "$out" >&2
      exit 2
    fi
    ;;
  design/tokens/tokens.json)
    if ! out="$("$sail" npm run tokens 2>&1)"; then
      printf 'Falha ao gerar os tokens:\n%s\n' "$out" >&2
      exit 2
    fi
    ;;
esac
exit 0
