import { Link } from '@inertiajs/react';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { Foto } from '@/types/foto';

type Props = {
    name: string;
    /** Ficha técnica: categoria, cidade e ano. */
    details: string[];
    photo: Foto;
    /** Sem link enquanto a obra não tem página própria. */
    href?: string;
};

export function ProjectCard({ name, details, photo, href }: Props) {
    const conteudo = (
        <>
            <div className="relative aspect-4/3 overflow-hidden rounded-md bg-surface-raised">
                <img
                    {...photo}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-0.75 origin-left scale-x-0 bg-accent shadow-glow-line transition-transform duration-500 group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
                />
            </div>
            <Eyebrow variant="mark">{details.join(' · ')}</Eyebrow>
            <h3 className="title">{name}</h3>
        </>
    );

    return href ? (
        <Link href={href} className="group flex flex-col gap-3">
            {conteudo}
        </Link>
    ) : (
        <article className="group flex flex-col gap-3">{conteudo}</article>
    );
}
