import { useEffect, useEffectEvent, useRef } from 'react';
import { carregarTurnstile } from '@/lib/turnstile';

type Props = {
    siteKey: string;
    language: string;
    /** Vazio quando o código venceu ou deu erro. */
    onToken: (token: string) => void;
};

/** Turnstile: quase sempre invisível, só aparece quando a Cloudflare precisa de um toque. Cada código vale um envio. */
export function Captcha({ siteKey, language, onToken }: Props) {
    const lugar = useRef<HTMLDivElement>(null);
    const avisar = useEffectEvent(onToken);

    useEffect(() => {
        let saiu = false;
        let remover = () => {};

        carregarTurnstile().then(
            (turnstile) => {
                if (saiu || !lugar.current) {
                    return;
                }

                const id = turnstile.render(lugar.current, {
                    sitekey: siteKey,
                    language,
                    theme: 'dark',
                    appearance: 'interaction-only',
                    callback: (token) => avisar(token),
                    'expired-callback': () => avisar(''),
                    'error-callback': () => avisar(''),
                });
                remover = () => id && turnstile.remove(id);
            },
            // Sem o script não há código, e o envio mostra o erro com o caminho pelo WhatsApp.
            () => avisar(''),
        );

        return () => {
            saiu = true;
            remover();
        };
    }, [siteKey, language]);

    return <div ref={lugar} />;
}
