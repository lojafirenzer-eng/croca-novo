import { Link } from '@/lib/router';

interface PromoBannerProps {
  position: 'top' | 'bottom';
  link?: string;
}

export function PromoBanner({ position, link = '/produtos?type=kits' }: PromoBannerProps) {
  const src =
    position === 'top'
      ? '/images/croca/detalhe-textura.webp'
      : '/images/croca/pov-sabores.webp';
  const alt =
    position === 'top'
      ? 'Crocá — Morangos inteiros liofilizados cobertos com chocolate'
      : 'Crocá — Kits com desconto progressivo até 20% OFF';

  return (
    <section className="w-full mt-0.5">
      <Link to={link} className="block w-full overflow-hidden">
        <img
          src={src}
          alt={alt}
          className="w-full h-auto max-h-[340px] object-cover"
        />
      </Link>
    </section>
  );
}
