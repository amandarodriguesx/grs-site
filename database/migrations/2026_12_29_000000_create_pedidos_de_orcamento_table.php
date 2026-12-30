<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pedidos_de_orcamento', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->string('servico', 50);
            $table->string('cidade', 100)->nullable();
            $table->string('prazo', 20)->nullable();
            $table->string('medidas', 100)->nullable();
            $table->text('descricao')->nullable();
            // Respostas às perguntas do serviço, pelo código (ADR 0014).
            $table->json('especificacoes');
            $table->string('nome', 100);
            $table->string('whatsapp', 15);
            $table->string('email')->nullable();
            $table->string('idioma', 5);
            $table->string('status', 20)->index();
            // Caminhos no disco "pedidos", que é privado.
            $table->json('fotos');
            // Também é quando a pessoa autorizou o uso dos dados (LGPD).
            $table->dateTime('recebido_em')->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pedidos_de_orcamento');
    }
};
