import { useState } from 'react';
import { X, Truck } from 'lucide-react';
import { Link } from '@/lib/router';

export function AppTopBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="w-full bg-[#1C1412] text-white px-3 py-2 flex items-center justify-center gap-2 relative">
      <Truck className="w-3.5 h-3.5 text-[#E8B4B8] hidden sm:inline shrink-0" />
      <p className="text-[11px] md:text-xs tracking-wide text-center pr-6">
        <strong className="font-semibold">Correios Grátis para todo o Brasil</strong> · Despacho em até 24h úteis de São Paulo – SP · Pix ou até 5x sem juros{' '}
        <Link to="/produtos?type=kits" className="underline underline-offset-4 ml-1 font-semibold hover:opacity-80">
          Ver kits até 20% OFF
        </Link>
      </p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 text-neutral-400 hover:text-white transition-colors"
        aria-label="Fechar aviso"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}