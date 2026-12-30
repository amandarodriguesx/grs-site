<x-mail::message>
# {{ __('emails.novo_pedido.titulo') }}

@foreach ($linhas as $campo => $valor)
**{{ __("emails.novo_pedido.campos.{$campo}") }}:** {{ $valor }}<br>
@endforeach

@if ($especificacoes !== [])
**{{ __('emails.novo_pedido.especificacoes') }}**

@foreach ($especificacoes as $pergunta => $resposta)
**{{ $pergunta }}:** {{ $resposta }}<br>
@endforeach

@endif
@if ($descricao !== [])
**{{ __('emails.novo_pedido.campos.descricao') }}:**

@foreach ($descricao as $linha)
{{ $linha }}<br>
@endforeach
@endif

{{ trans_choice('emails.novo_pedido.fotos', $totalDeFotos) }}

<x-mail::button :url="$linkDoWhatsApp">
{{ __('emails.novo_pedido.responder') }}
</x-mail::button>
</x-mail::message>
