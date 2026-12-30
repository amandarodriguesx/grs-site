type Props = {
    /** Número com dois dígitos, como "01". */
    number: string;
    title: string;
    description: string;
    selected: boolean;
    onSelect: () => void;
};

/** Botão grande do primeiro passo do orçamento. */
export function ServiceOption({ number, title, description, selected, onSelect }: Props) {
    return (
        <button
            type="button"
            aria-pressed={selected}
            onClick={onSelect}
            className="flex min-h-28 cursor-pointer flex-col gap-1.5 rounded-md border border-line bg-bg p-4 text-left outline-accent transition-colors duration-150 hover:border-line-strong aria-pressed:border-accent aria-pressed:bg-accent/15 aria-pressed:inset-ring aria-pressed:inset-ring-accent motion-reduce:transition-none"
        >
            <span aria-hidden="true" className="label text-accent">
                {number}
            </span>
            <span className="text-lg leading-tight font-semibold">{title}</span>
            <span className="text-sm text-ink-muted">{description}</span>
        </button>
    );
}
