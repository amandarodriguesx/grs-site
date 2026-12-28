import type { LucideIcon } from 'lucide-react';

const TAMANHOS = { sm: 'size-5', md: 'size-6', lg: 'size-10' };

type Props = {
    icon: LucideIcon;
    size?: keyof typeof TAMANHOS;
};

/** Ícone de linha, sempre decorativo: o texto ao lado, ou o aria-label do botão, diz o que ele significa. */
export function Icon({ icon: Desenho, size = 'md' }: Props) {
    return <Desenho aria-hidden strokeWidth={1.5} className={`${TAMANHOS[size]} shrink-0`} />;
}
