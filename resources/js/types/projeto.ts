export type CategoriaDeProjeto = 'quadras' | 'skate' | 'parkour' | 'estruturas' | 'laser';

/** Uma obra como o Laravel envia (App\Application\Portfolio\ListarProjetosEmDestaque\ProjetoEmDestaque). */
export type Projeto = {
    codigo: string;
    categoria: CategoriaDeProjeto;
    /** Nulos enquanto o cliente não confirma o dado. */
    nome: string | null;
    cidade: string | null;
    ano: number | null;
    descricaoDaFoto: string;
};
