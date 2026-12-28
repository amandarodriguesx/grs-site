<?php

declare(strict_types=1);

use App\Models\User;
use Filament\Auth\MultiFactor\App\AppAuthentication;
use Filament\Auth\Pages\EditProfile;
use Illuminate\Support\Facades\Hash;
use Livewire\Livewire;

use function Pest\Laravel\actingAs;
use function Pest\Laravel\get;

test('o perfil exige login', function (): void {
    get('/admin/profile')->assertRedirect('/admin/login');
});

test('o perfil abre para quem já configurou o segundo fator', function (): void {
    $usuario = User::factory()->create();
    $usuario->saveAppAuthenticationSecret(app(AppAuthentication::class)->generateSecret());

    actingAs($usuario)->get('/admin/profile')->assertOk()->assertSee($usuario->email);
});

test('a pessoa troca o próprio e-mail informando a senha atual', function (): void {
    $usuario = User::factory()->create();
    actingAs($usuario);

    Livewire::test(EditProfile::class)
        ->fillForm(['email' => 'novo@example.test', 'currentPassword' => 'senha-de-teste'])
        ->call('save')
        ->assertHasNoFormErrors();

    expect($usuario->refresh()->email)->toBe('novo@example.test');
});

test('sem a senha atual certa o e-mail não muda', function (): void {
    $usuario = User::factory()->create();
    $emailAntigo = $usuario->email;
    actingAs($usuario);

    Livewire::test(EditProfile::class)
        ->fillForm(['email' => 'novo@example.test', 'currentPassword' => 'senha errada'])
        ->call('save')
        ->assertHasFormErrors(['currentPassword']);

    expect($usuario->refresh()->email)->toBe($emailAntigo);
});

test('a pessoa troca a própria senha', function (): void {
    $usuario = User::factory()->create();
    actingAs($usuario);

    Livewire::test(EditProfile::class)
        ->fillForm([
            'password' => 'outra-senha-de-teste',
            'passwordConfirmation' => 'outra-senha-de-teste',
            'currentPassword' => 'senha-de-teste',
        ])
        ->call('save')
        ->assertHasNoFormErrors();

    expect(Hash::check('outra-senha-de-teste', $usuario->refresh()->password))->toBeTrue();
});

test('a senha nova precisa de pelo menos 12 caracteres', function (): void {
    actingAs(User::factory()->create());

    Livewire::test(EditProfile::class)
        ->fillForm([
            'password' => 'onze-letras',
            'passwordConfirmation' => 'onze-letras',
            'currentPassword' => 'senha-de-teste',
        ])
        ->call('save')
        ->assertHasFormErrors(['password']);
});
