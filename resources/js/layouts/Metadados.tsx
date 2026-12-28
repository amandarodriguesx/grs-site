import { Head, usePage } from '@inertiajs/react';

type Props = {
    title: string;
    description?: string;
};

/** Título, descrição, canonical e hreflang. Toda página do site usa este componente. */
export function Metadados({ title, description }: Props) {
    const { idioma } = usePage().props;
    const padrao = idioma.alternativas.find(({ tag }) => tag === 'pt-BR');

    return (
        <Head title={title}>
            {description && <meta head-key="description" name="description" content={description} />}
            {idioma.canonical && <link head-key="canonical" rel="canonical" href={idioma.canonical} />}
            {idioma.alternativas.map(({ tag, url }) => (
                <link key={tag} head-key={`hreflang-${tag}`} rel="alternate" hrefLang={tag} href={url} />
            ))}
            {padrao && <link head-key="hreflang-x-default" rel="alternate" hrefLang="x-default" href={padrao.url} />}
        </Head>
    );
}
