# 0004 — Ambiente com Docker (Laravel Sail)

- **Status:** aceita
- **Data:** 2026-12-24

## Contexto

A máquina de desenvolvimento é Windows com XAMPP. O PHP do XAMPP não acompanha a versão exigida pelo Laravel 13 e não tem Redis nem Mailpit. O servidor final ainda não foi escolhido.

## Decisão

- Laravel Sail com PHP 8.4, MySQL 8, Redis e Mailpit, rodando no Docker Desktop com WSL2.
- O projeto fica no sistema de arquivos do Ubuntu (WSL), não em `C:\`, por desempenho.
- Todo comando roda pelo Sail (`sail composer`, `sail npm`, `sail artisan`).
- MySQL em vez de PostgreSQL por ser o mais oferecido nas hospedagens brasileiras.

## Consequências

- Ambiente igual para qualquer pessoa e para o CI.
- Exige Docker Desktop e WSL2 (passo a passo em `docs/06-ambiente.md`).
- O XAMPP precisa estar desligado enquanto o Sail roda (portas 80 e 3306).
