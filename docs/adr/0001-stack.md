# 0001 — Stack: Laravel, Inertia, React e Filament

- **Status:** aceita
- **Data:** 2026-12-12 (versões revistas em 2026-12-24)

## Contexto

O site precisa de painel para cadastrar obras e acompanhar pedidos, formulário com e-mail e upload, dois idiomas, SEO bom e cenas 3D. A responsável pelo projeto trabalha com PHP e PhpStorm. Java (Spring Boot) foi avaliado.

## Decisão

- **Backend:** Laravel 13 com PHP 8.4.
- **Front:** Inertia 3 com SSR, React 19, TypeScript strict e Tailwind 4, a partir do starter kit oficial de React (`laravel/react-starter-kit`), sem as telas de login do público.
- **Painel:** Filament 5 em `/admin`.
- **3D (fase 3):** Three.js com React Three Fiber e drei; GSAP e Lenis para movimento.
- **Testes e qualidade:** Pest (com testes de arquitetura), PHPStan/Larastan no nível máximo, deptrac, Pint, ESLint com boundaries, Vitest, Lighthouse CI.

Na fase 0b, confirmar as versões estáveis mais recentes e usá-las se forem compatíveis entre si.

## Consequências

- Um repositório e um deploy só; painel pronto sem escrever CRUD.
- SSR exige Node no servidor (influencia a hospedagem na fase 4).
- O starter kit traz autenticação e componentes shadcn que o site não usa; eles são removidos na fase 0b.

## Alternativas consideradas

- **Spring Boot + Next.js:** mesmo nível de segurança, mas sem painel pronto, dois serviços para hospedar e mais código para o mesmo resultado.
- **Next.js ou Astro + CMS headless:** ótimo SEO e 3D, mas sai do PHP e exige dois serviços.
- **WordPress com tema próprio:** edição fácil, mas 3D customizado e arquitetura limpa ficam difíceis.
