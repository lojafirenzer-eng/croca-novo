import { CROCA_BRAND } from '@/data/crocaProducts';

export function Logo({ className = '', inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <img
      src={inverted ? CROCA_BRAND.logoWhite : CROCA_BRAND.logoDark}
      alt="Crocá"
      className={className}
    />
  );
}
