/** Nulos até o cliente confirmar os contatos. */
export type Contato = {
    /** Só dígitos, com DDI e DDD. */
    whatsapp: string | null;
    email: string | null;
};
