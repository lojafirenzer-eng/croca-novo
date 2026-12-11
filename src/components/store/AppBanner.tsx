import { ArrowRight } from 'lucide-react';
import { Link } from '@/lib/router';

export function AppBanner() {
  return (
    <section className="w-full relative overflow-hidden bg-[#1C1412]">
      <div className="relative w-full min-h-[280px] md:min-h-[340px] flex items-center justify-center">
        <img
          src="/images/croca/crocancia-estalo.webp"
          alt="Crocá — Morango inteiro liofilizado com chocolate"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          loading="lazy"
        />
        <div className="relative z-10 max-w-2xl mx-auto px-6 py-12 text-center text-white space-y-4">
          <p className="text-xs uppercase tracking-[0.25em] text-[#F2B8C2] font-semibold">
            7 sabores · Pacote de 250 g
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            Pronto para ouvir o crec?
          </h2>
          <p className="text-sm text-white/85 max-w-lg mx-auto">
            Escolha seu sabor, pague no Pix ou em até 5x de R$ 7,18 sem juros pelo mesmo preço e receba com Correios Grátis para todo o Brasil.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/produtos?type=sabores"
              className="inline-flex items-center gap-2 bg-white text-[#1C1412] px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition-colors"
            >
              Escolher meu sabor
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/produtos?type=kits"
              className="inline-flex items-center gap-2 border border-white/70 text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#1C1412] transition-colors"
            >
              Ver kits até 20% OFF
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
