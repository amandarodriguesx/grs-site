type Props = {
    /** Passo atual, a partir de 1. */
    current: number;
    total: number;
    /** O que o leitor de tela ouve, como "Passo 1 de 3 · Serviço". */
    label: string;
};

export function Stepper({ current, total, label }: Props) {
    return (
        <div className="flex flex-col gap-3">
            <div aria-hidden="true" className="flex gap-1.5">
                {Array.from({ length: total }, (_, indice) => (
                    <span key={indice} className={`h-0.75 flex-1 ${indice < current ? 'bg-accent' : 'bg-line'}`} />
                ))}
            </div>
            <p className="label text-ink-muted">{label}</p>
        </div>
    );
}
