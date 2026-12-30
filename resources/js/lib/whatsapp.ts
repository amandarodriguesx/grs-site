/** Sem número, o WhatsApp abre e pede para escolher a conversa. A mensagem já chega escrita, sem ser enviada. */
export function linkDoWhatsApp(numero: string | null, mensagem?: string): string {
    const link = `https://wa.me/${(numero ?? '').replace(/\D/g, '')}`;

    return mensagem ? `${link}?text=${encodeURIComponent(mensagem)}` : link;
}

/** 5541999998888 vira (41) 99999-8888. Número de outro país sai com o + na frente. */
export function formatarWhatsApp(numero: string): string {
    const digitos = numero.replace(/\D/g, '');
    const brasileiro = /^55(\d{2})(\d{4,5})(\d{4})$/.exec(digitos);

    return brasileiro ? `(${brasileiro[1]}) ${brasileiro[2]}-${brasileiro[3]}` : `+${digitos}`;
}
