/** Um serviço como o Laravel envia (App\Application\Catalogo\ListarServicos\ServicoListado). */
export type Servico = {
    codigo: string;
    titulo: [string, string];
    descricao: string;
    descricaoDaFoto: string;
    destaque: boolean;
};
