/**
 * Servidor para medir a velocidade do site com o Lighthouse, aqui e no CI. Não é o servidor de produção.
 *
 * O `php artisan serve` não tem HTTPS nem HTTP/2, não comprime e não usa cache, e o Lighthouse mediria isso, e não o
 * site. Este faz o que qualquer hospedagem faz: entrega os arquivos de public/ e passa o resto para o Laravel.
 *
 * Uso: node scripts/servidor-de-medicao.mjs [porta] [endereço do Laravel]
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { request } from 'node:http';
import { createSecureServer } from 'node:http2';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { setTimeout } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const porta = Number(process.argv[2] ?? 8443);
const laravel = new URL(process.argv[3] ?? 'http://127.0.0.1:8000');
const publico = fileURLToPath(new URL('../public/', import.meta.url));

const TIPOS = {
    '.avif': 'image/avif',
    '.css': 'text/css; charset=utf-8',
    '.ico': 'image/x-icon',
    '.jpg': 'image/jpeg',
    '.js': 'text/javascript; charset=utf-8',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.txt': 'text/plain; charset=utf-8',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
};
const DA_CONEXAO = ['connection', 'host', 'keep-alive', 'transfer-encoding'];
const COMPRIMIVEL = /^(text\/|image\/svg|application\/json)/;

/** Um certificado descartável, só para o HTTPS funcionar em localhost. */
function certificado() {
    const pasta = mkdtempSync(join(tmpdir(), 'medicao-'));
    const [key, cert] = [join(pasta, 'chave.pem'), join(pasta, 'certificado.pem')];

    try {
        execFileSync(
            'openssl',
            ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '1', '-subj', '/CN=localhost', '-keyout', key, '-out', cert],
            { stdio: 'ignore' },
        );

        return { key: readFileSync(key), cert: readFileSync(cert) };
    } finally {
        rmSync(pasta, { recursive: true });
    }
}

function responder(pedido, resposta, status, cabecalhos, corpo) {
    const comprimir = COMPRIMIVEL.test(cabecalhos['content-type'] ?? '') && /\bgzip\b/.test(pedido.headers['accept-encoding'] ?? '');
    const enviado = comprimir ? gzipSync(corpo) : corpo;

    resposta.writeHead(status, {
        ...cabecalhos,
        ...(comprimir ? { 'content-encoding': 'gzip', vary: 'Accept-Encoding' } : {}),
        'content-length': enviado.length,
    });
    resposta.end(enviado);
}

function passarParaOLaravel(pedido, resposta) {
    const host = pedido.headers[':authority'] ?? pedido.headers.host;
    // O Laravel não sabe do HTTPS e escreve os endereços com http.
    const comHttps = (texto) => texto.replaceAll(`http://${host}`, `https://${host}`);
    const headers = Object.fromEntries(Object.entries(pedido.headers).filter(([nome]) => !nome.startsWith(':')));

    const repassado = request(
        { host: laravel.hostname, port: laravel.port || 80, method: pedido.method, path: pedido.url, headers: { ...headers, host } },
        async (recebida) => {
            const corpo = Buffer.concat(await Array.fromAsync(recebida));
            // Estes valem só para a conexão com o Laravel; o HTTP/2 nem os aceita.
            const cabecalhos = Object.fromEntries(Object.entries(recebida.headers).filter(([nome]) => !DA_CONEXAO.includes(nome)));
            const html = cabecalhos['content-type']?.startsWith('text/html');

            for (const nome of ['link', 'location']) {
                if (cabecalhos[nome]) {
                    cabecalhos[nome] = comHttps(cabecalhos[nome]);
                }
            }

            responder(pedido, resposta, recebida.statusCode, cabecalhos, html ? Buffer.from(comHttps(corpo.toString())) : corpo);
        },
    );

    repassado.on('error', () => {
        resposta.writeHead(502);
        resposta.end();
    });
    pedido.pipe(repassado);
}

/** Espera a primeira página já escrita pelo SSR, para a medição não começar com o site ainda subindo. */
async function esperarOSite() {
    for (let tentativa = 0; tentativa < 60; tentativa++) {
        const html = await fetch(laravel)
            .then((resposta) => (resposta.ok ? resposta.text() : ''))
            .catch(() => '');

        if (html.includes('<h1')) {
            return;
        }

        await setTimeout(1000);
    }

    throw new Error(`O site não respondeu em ${laravel} com a página do SSR.`);
}

await esperarOSite();

createSecureServer({ ...certificado(), allowHTTP1: true }, async (pedido, resposta) => {
    const caminho = normalize(decodeURIComponent(new URL(pedido.url, 'http://local').pathname));
    const tipo = TIPOS[extname(caminho)];
    const arquivo = tipo && (await readFile(join(publico, caminho)).catch(() => null));

    if (!arquivo) {
        passarParaOLaravel(pedido, resposta);

        return;
    }

    // Os arquivos do Vite têm um código no nome: mudou o conteúdo, muda o endereço.
    const cache = caminho.startsWith('/build/assets/') ? 'public, max-age=31536000, immutable' : 'public, max-age=604800';

    responder(pedido, resposta, 200, { 'content-type': tipo, 'cache-control': cache }, arquivo);
}).listen(porta, () => console.log(`Servidor de medição em https://localhost:${porta}`));
