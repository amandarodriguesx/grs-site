import { useId } from 'react';

type Props = {
    label: string;
    options: { value: string; label: string }[];
    selected: string[];
    onToggle: (value: string) => void;
    error?: string;
};

/** Pergunta que se responde tocando nas opções. Tocar de novo desmarca. */
export function OptionGroup({ label, options, selected, onToggle, error }: Props) {
    const id = useId();
    const erroId = `${id}-erro`;

    return (
        <div role="group" aria-labelledby={id} aria-describedby={error ? erroId : undefined} className="flex flex-col gap-2">
            <p id={id} className="body-sm font-medium">
                {label}
            </p>
            <div className="flex flex-wrap gap-2">
                {options.map((opcao) => (
                    <button
                        key={opcao.value}
                        type="button"
                        aria-pressed={selected.includes(opcao.value)}
                        onClick={() => onToggle(opcao.value)}
                        className="body-sm min-h-11 cursor-pointer rounded-md border border-line-strong bg-surface-raised px-4 py-2 text-left transition-colors duration-150 hover:border-ink aria-pressed:border-accent aria-pressed:bg-accent/15 motion-reduce:transition-none"
                    >
                        {opcao.label}
                    </button>
                ))}
            </div>
            {error && (
                <p id={erroId} role="alert" className="text-sm text-danger">
                    {error}
                </p>
            )}
        </div>
    );
}
