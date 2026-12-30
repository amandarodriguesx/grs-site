import { Link } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import { Icon } from '@/components/ui/Icon';
import { Imagem } from '@/components/ui/Imagem';
import type { Foto } from '@/types/foto';

type Props = {
    /** As duas linhas do título; a segunda sai em laranja. */
    title: [string, string];
    description: string;
    cta: string;
    href: string;
    photo: Foto;
    icon: LucideIcon;
    /** Título maior no desktop, para o card que ocupa duas linhas da grade. */
    featured?: boolean;
    onClick?: () => void;
};

export function ServiceCard({ title, description, cta, href, photo, icon, featured = false, onClick }: Props) {
    return (
        <Link
            href={href}
            onClick={onClick}
            className="group relative flex h-full min-h-80 flex-col justify-between overflow-hidden rounded-md border border-line bg-surface p-5 transition-colors duration-150 hover:border-accent/70 motion-reduce:transition-none lg:min-h-75"
        >
            <Imagem
                foto={photo}
                className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
            <span aria-hidden="true" className="absolute inset-0 scrim-card" />
            <span className="relative flex size-12 items-center justify-center rounded-md border border-accent/70 bg-bg/70 text-accent">
                <Icon icon={icon} />
            </span>
            <div className="relative flex flex-col gap-2">
                <h3 className={featured ? 'card-title lg:card-title-lg' : 'card-title'}>
                    {title[0]} <span className="block text-accent">{title[1]}</span>
                </h3>
                <p className="text-sm text-steel">{description}</p>
                <p className="text-sm font-semibold tracking-wider text-accent uppercase">
                    {cta} <span aria-hidden="true">→</span>
                </p>
            </div>
        </Link>
    );
}
