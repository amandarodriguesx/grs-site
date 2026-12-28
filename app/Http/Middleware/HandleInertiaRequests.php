<?php

declare(strict_types=1);

namespace App\Http\Middleware;

use App\Domain\Compartilhado\Idioma;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /** @var string */
    protected $rootView = 'app';

    /** @return array<string, mixed> */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'contato' => config('grs.contato'),
            // Só na hora de responder: o idioma é definido pelo middleware da rota, que roda depois deste.
            'idioma' => fn (): array => $this->idioma($request),
        ];
    }

    /**
     * O idioma da página e o endereço dela em cada idioma, para canonical, hreflang e o seletor PT/EN.
     *
     * @return array{atual: string, canonical: string|null, alternativas: list<array{tag: string, url: string}>}
     */
    private function idioma(Request $request): array
    {
        $atual = Idioma::tryFrom(app()->getLocale()) ?? Idioma::Portugues;
        $rota = $request->route();
        $nome = (string) $rota?->getName();

        // Páginas fora do site público, como /componentes, não têm versão em outro idioma.
        if (! Str::startsWith($nome, $atual->sigla().'.')) {
            return ['atual' => $atual->tag(), 'canonical' => null, 'alternativas' => []];
        }

        $url = fn (Idioma $idioma): string => route(
            $idioma->sigla().'.'.Str::after($nome, '.'),
            $rota?->parameters() ?? [],
        );

        return [
            'atual' => $atual->tag(),
            'canonical' => $url($atual),
            'alternativas' => array_map(
                fn (Idioma $idioma): array => ['tag' => $idioma->tag(), 'url' => $url($idioma)],
                Idioma::cases(),
            ),
        ];
    }
}
