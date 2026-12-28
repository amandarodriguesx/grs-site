/// <reference types="vite/client" />

// Fotos geradas no build pelo vite-imagetools (ADR 0012).
declare module '*&as=picture' {
    const imagem: import('./foto').ImagemGerada;
    export default imagem;
}
