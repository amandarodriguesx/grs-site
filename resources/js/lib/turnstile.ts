type Opcoes = {
    sitekey: string;
    language: string;
    theme: 'dark';
    appearance: 'interaction-only';
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
};

type Turnstile = {
    render: (onde: HTMLElement, opcoes: Opcoes) => string | undefined;
    remove: (id: string) => void;
};

declare global {
    interface Window {
        turnstile?: Turnstile;
    }
}

const ENDERECO = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let carregando: Promise<Turnstile> | undefined;

/** Baixa o script da Cloudflare só quando a pessoa chega ao último passo. */
export function carregarTurnstile(): Promise<Turnstile> {
    carregando ??= new Promise<Turnstile>((pronto, falhou) => {
        const script = document.createElement('script');
        script.src = ENDERECO;
        script.async = true;
        script.onload = () => (window.turnstile ? pronto(window.turnstile) : falhou(new Error('turnstile')));
        script.onerror = () => falhou(new Error('turnstile'));
        document.head.append(script);
    }).catch((erro: unknown) => {
        // Deixa tentar de novo, por exemplo quando a internet volta.
        carregando = undefined;
        throw erro;
    });

    return carregando;
}
