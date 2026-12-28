<?php

declare(strict_types=1);

use App\Filament\Auth\Login;
use App\Models\User;
use Filament\Auth\MultiFactor\App\AppAuthentication;
use Illuminate\Support\Facades\Date;
use Livewire\Features\SupportTesting\Testable;
use Livewire\Livewire;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\assertAuthenticatedAs;
use function Pest\Laravel\assertGuest;
use function Pest\Laravel\get;
use function Pest\Laravel\travel;

/** @return Testable<Login> */
function entrar(User $usuario, string $senha): Testable
{
    return Livewire::test(Login::class)
        ->fillForm(['email' => $usuario->email, 'password' => $senha])
        ->call('authenticate');
}

test('o painel pede login', function (): void {
    get('/admin')->assertRedirect('/admin/login');
    get('/admin/login')->assertOk();
});

test('quem ainda não configurou o segundo fator é levado a configurar', function (): void {
    actingAs(User::factory()->create())
        ->get('/admin')
        ->assertRedirect('/admin/multi-factor-authentication/set-up');
});

test('com o segundo fator configurado, a senha sozinha não entra', function (): void {
    $usuario = User::factory()->create();
    $usuario->saveAppAuthenticationSecret(app(AppAuthentication::class)->generateSecret());

    entrar($usuario, 'senha-de-teste')->assertNoRedirect();

    assertGuest();
});

test('a senha certa entra', function (): void {
    $usuario = User::factory()->create();

    entrar($usuario, 'senha-de-teste')->assertHasNoErrors();

    assertAuthenticatedAs($usuario);
});

test('cinco senhas erradas bloqueiam o login por 15 minutos', function (): void {
    Date::setTestNow('2026-01-01 12:00:00');
    $usuario = User::factory()->create();

    foreach (range(1, 5) as $tentativa) {
        entrar($usuario, 'senha errada')->assertHasErrors('data.email');
    }

    // Depois de 14 minutos o limite por minuto do Filament já passou: quem segura é o nosso bloqueio.
    travel(14)->minutes();
    entrar($usuario, 'senha-de-teste')->assertNotified();
    assertGuest();

    travel(2)->minutes();
    entrar($usuario, 'senha-de-teste')->assertHasNoErrors();
    assertAuthenticatedAs($usuario);
});
