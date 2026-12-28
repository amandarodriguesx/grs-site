import { Icon } from '@/components/ui/Icon';
import { WhatsApp } from '@/components/ui/icones';

type Props = {
    href: string;
    label: string;
    onClick?: () => void;
};

export function WhatsAppFab({ href, label, onClick }: Props) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            onClick={onClick}
            className="fixed right-4 bottom-4 z-40 flex size-14 items-center justify-center rounded-pill bg-accent text-on-accent shadow-fab transition-colors duration-150 hover:bg-accent-strong motion-reduce:transition-none lg:right-10 lg:bottom-9"
        >
            <Icon icon={WhatsApp} />
        </a>
    );
}
