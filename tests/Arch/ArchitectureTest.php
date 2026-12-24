<?php

declare(strict_types=1);

/*
 * Testes de arquitetura. Eles transformam as regras de docs/03-arquitetura.md em build quebrado.
 * Não afrouxe uma regra para um teste passar: mude o código ou registre um ADR explicando a exceção.
 */

arch('o domínio é PHP puro: não conhece framework nem outras camadas')
    ->expect('App\Domain')
    ->not->toUse([
        'Illuminate',
        'Laravel',
        'Inertia',
        'Filament',
        'Livewire',
        'Carbon',
        'App\Application',
        'App\Infrastructure',
        'App\Http',
        'App\Filament',
        'App\Models',
    ]);

arch('a aplicação só conhece o domínio')
    ->expect('App\Application')
    ->not->toUse([
        'Illuminate',
        'Laravel',
        'Inertia',
        'Filament',
        'App\Infrastructure',
        'App\Http',
        'App\Filament',
        'App\Models',
    ]);

arch('casos de uso são classes finais')
    ->expect('App\Application')
    ->classes()
    ->toBeFinal();

arch('objetos de domínio são classes finais')
    ->expect('App\Domain')
    ->classes()
    ->toBeFinal();

arch('domínio e aplicação só declaram interfaces de repositório: a implementação fica na infraestrutura')
    ->expect(['App\Domain', 'App\Application'])
    ->classes()
    ->not->toHaveSuffix('Repositorio');

arch('controllers são finos: sem Eloquent, sem banco, sem infraestrutura')
    ->expect('App\Http\Controllers')
    ->not->toUse([
        'App\Infrastructure',
        'App\Models',
        'Illuminate\Database',
        'Illuminate\Support\Facades\DB',
    ]);

arch('controllers terminam em Controller')
    ->expect('App\Http\Controllers')
    ->toHaveSuffix('Controller');

arch('requests de formulário validam a entrada')
    ->expect('App\Http\Requests')
    ->toExtend('Illuminate\Foundation\Http\FormRequest')
    ->toHaveSuffix('Request');

arch('models Eloquent ficam fora do domínio e da aplicação')
    ->expect('Illuminate\Database\Eloquent\Model')
    ->toOnlyBeUsedIn(['App\Infrastructure', 'App\Models', 'App\Filament', 'App\Providers', 'Database', 'Tests']);

arch('todo arquivo PHP usa tipos estritos')
    ->expect('App')
    ->toUseStrictTypes();

arch()->preset()->php();

arch()->preset()->security();
