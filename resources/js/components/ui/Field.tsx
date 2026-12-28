import { useId } from 'react';
import type { ComponentProps, ReactNode } from 'react';

type Rotulo = {
    label: ReactNode;
    /** Complemento em cinza ao lado do rótulo, como "(opcional)". */
    hint?: string;
    error?: string;
};

type SemEstilo<T extends 'input' | 'textarea' | 'select'> = Omit<ComponentProps<T>, 'className' | 'style' | 'id'>;

const CONTROLE = 'min-h-12 w-full rounded-sm border bg-surface-raised text-base text-ink placeholder:text-ink-muted';

const borda = (error?: string) => (error ? 'border-danger' : 'border-line-strong');

/** Liga o controle ao texto do erro, para o leitor de tela anunciar os dois juntos. */
function useErro(error?: string) {
    const id = useId();
    const erroId = `${id}-erro`;

    return { id, erroId, aria: error ? { 'aria-invalid': true, 'aria-describedby': erroId } : {} };
}

function MensagemDeErro({ id, children }: { id: string; children?: string }) {
    return children ? (
        <p id={id} role="alert" className="text-sm text-danger">
            {children}
        </p>
    ) : null;
}

function Moldura({ id, erroId, label, hint, error, children }: Rotulo & { id: string; erroId: string; children: ReactNode }) {
    return (
        <div className="flex flex-col gap-2">
            <label htmlFor={id} className="body-sm font-medium">
                {label}
                {hint && <span className="font-normal text-ink-muted"> {hint}</span>}
            </label>
            {children}
            <MensagemDeErro id={erroId}>{error}</MensagemDeErro>
        </div>
    );
}

export function TextField({ label, hint, error, type = 'text', ...props }: Rotulo & SemEstilo<'input'>) {
    const { id, erroId, aria } = useErro(error);

    return (
        <Moldura id={id} erroId={erroId} label={label} hint={hint} error={error}>
            <input id={id} type={type} className={`${CONTROLE} ${borda(error)} px-4`} {...aria} {...props} />
        </Moldura>
    );
}

export function TextAreaField({ label, hint, error, rows = 4, ...props }: Rotulo & SemEstilo<'textarea'>) {
    const { id, erroId, aria } = useErro(error);

    return (
        <Moldura id={id} erroId={erroId} label={label} hint={hint} error={error}>
            <textarea id={id} rows={rows} className={`${CONTROLE} ${borda(error)} resize-y px-4 py-3`} {...aria} {...props} />
        </Moldura>
    );
}

/** As opções entram como filhos: <option value="...">. */
export function SelectField({ label, hint, error, children, ...props }: Rotulo & SemEstilo<'select'>) {
    const { id, erroId, aria } = useErro(error);

    return (
        <Moldura id={id} erroId={erroId} label={label} hint={hint} error={error}>
            <select id={id} className={`${CONTROLE} ${borda(error)} px-3`} {...aria} {...props}>
                {children}
            </select>
        </Moldura>
    );
}

export function CheckboxField({ label, error, ...props }: Omit<Rotulo, 'hint'> & Omit<SemEstilo<'input'>, 'type'>) {
    const { id, erroId, aria } = useErro(error);

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-start gap-3">
                <input id={id} type="checkbox" className="mt-3 size-5 shrink-0 accent-accent" {...aria} {...props} />
                <label htmlFor={id} className="body-sm min-h-11 cursor-pointer py-2.5 text-ink-muted">
                    {label}
                </label>
            </div>
            <MensagemDeErro id={erroId}>{error}</MensagemDeErro>
        </div>
    );
}
