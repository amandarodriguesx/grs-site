import { useT } from '@/i18n/useT';

const PASSOS = ['passo_1', 'passo_2', 'passo_3', 'passo_4'] as const;

export function ComoTrabalhamos() {
    const t = useT();

    return (
        <section>
            <div className="mx-auto flex max-w-site flex-col gap-10 px-4 pb-16 lg:px-12 lg:pb-24">
                <h2 className="display-lg">
                    {t('home.processo.titulo_linha_1')}{' '}
                    <span className="block text-accent">{t('home.processo.titulo_linha_2')}</span>
                </h2>
                <ol className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
                    {PASSOS.map((passo, indice) => (
                        <li key={passo} className="flex flex-col gap-2">
                            <span
                                aria-hidden="true"
                                className={`mb-5 h-0.5 ${indice === 0 ? 'bg-accent shadow-glow-line' : 'bg-line'}`}
                            />
                            {/* A lista numerada já diz a ordem ao leitor de tela. */}
                            <span aria-hidden="true" className="step-number text-accent">
                                {String(indice + 1).padStart(2, '0')}
                            </span>
                            <h3 className="card-title">{t(`home.processo.${passo}.titulo`)}</h3>
                            <p className="body-sm text-steel">{t(`home.processo.${passo}.texto`)}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
