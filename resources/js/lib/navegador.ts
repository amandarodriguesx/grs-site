import { useSyncExternalStore } from 'react';

/** Estados do navegador que decidem se algo pode se mexer. No servidor, todos são falsos. */

const noServidor = () => false;

function observarCarga(avisar: () => void) {
    window.addEventListener('load', avisar);

    return () => window.removeEventListener('load', avisar);
}

/** A página e a foto principal já carregaram. */
export function usePaginaCarregada(): boolean {
    return useSyncExternalStore(observarCarga, () => document.readyState === 'complete', noServidor);
}

const MOVIMENTO = '(prefers-reduced-motion: reduce)';

function observarMovimento(avisar: () => void) {
    const consulta = window.matchMedia(MOVIMENTO);
    consulta.addEventListener('change', avisar);

    return () => consulta.removeEventListener('change', avisar);
}

export function useReduzirMovimento(): boolean {
    return useSyncExternalStore(observarMovimento, () => window.matchMedia(MOVIMENTO).matches, noServidor);
}

function observarAba(avisar: () => void) {
    document.addEventListener('visibilitychange', avisar);

    return () => document.removeEventListener('visibilitychange', avisar);
}

export function useAbaVisivel(): boolean {
    return useSyncExternalStore(observarAba, () => document.visibilityState === 'visible', noServidor);
}
