import { useSyncExternalStore } from 'react';

function observar(avisar: () => void) {
    window.addEventListener('scroll', avisar, { passive: true });

    return () => window.removeEventListener('scroll', avisar);
}

/** Diz se a página saiu do começo. No servidor, sempre falso. */
export function useRolou(): boolean {
    return useSyncExternalStore(
        observar,
        () => window.scrollY > 8,
        () => false,
    );
}
