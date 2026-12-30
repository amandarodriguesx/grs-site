import { Upload, X } from 'lucide-react';
import { useId } from 'react';
import { Icon } from '@/components/ui/Icon';

type Props = {
    label: string;
    hint: string;
    /** Tipos aceitos, separados por vírgula. */
    accept: string;
    files: File[];
    onAdd: (files: File[]) => void;
    onRemove: (index: number) => void;
    /** Nome do botão de remover, para o leitor de tela. */
    removeLabel: (name: string) => string;
    error?: string;
};

export function PhotoField({ label, hint, accept, files, onAdd, onRemove, removeLabel, error }: Props) {
    const id = useId();
    const ajudaId = `${id}-ajuda`;
    const erroId = `${id}-erro`;

    return (
        <div className="flex flex-col gap-2">
            <label
                htmlFor={id}
                className="relative flex cursor-pointer items-center gap-4 border border-dashed border-line-strong p-5 transition-colors duration-150 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent hover:border-ink motion-reduce:transition-none"
            >
                <span className="text-steel">
                    <Icon icon={Upload} />
                </span>
                <span className="flex flex-col">
                    <span className="font-semibold">{label}</span>
                    <span id={ajudaId} className="text-sm text-ink-muted">
                        {hint}
                    </span>
                </span>
                <input
                    id={id}
                    type="file"
                    multiple
                    accept={accept}
                    aria-label={label}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? `${ajudaId} ${erroId}` : ajudaId}
                    className="sr-only"
                    onChange={({ target }) => {
                        onAdd([...(target.files ?? [])]);
                        // Deixa escolher de novo um arquivo que foi removido.
                        target.value = '';
                    }}
                />
            </label>
            {files.length > 0 && (
                <ul className="flex flex-col gap-1">
                    {files.map((arquivo, indice) => (
                        <li key={`${indice}-${arquivo.name}`} className="flex items-center justify-between gap-3 bg-surface-raised pl-4">
                            <span className="body-sm min-w-0 truncate">{arquivo.name}</span>
                            <button
                                type="button"
                                aria-label={removeLabel(arquivo.name)}
                                onClick={() => onRemove(indice)}
                                className="flex size-11 shrink-0 cursor-pointer items-center justify-center text-ink-muted hover:text-ink"
                            >
                                <Icon icon={X} size="sm" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            {error && (
                <p id={erroId} role="alert" className="text-sm text-danger">
                    {error}
                </p>
            )}
        </div>
    );
}
