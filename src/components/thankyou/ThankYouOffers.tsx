import { Link } from '@/lib/router';
import { CROCA_KITS } from '@/data/crocaProducts';
import { formatPrice, calculateInstallments } from '@/lib/shopify';

export function ThankYouOffers() {
  const featured = CROCA_KITS.filter((k) => !k.customizable).slice(0, 3);

  return (
    <section className="pt-6 space-y-4">
      <div className="text-center">
        <p className="text-xs uppercase tracking-widest text-[#B8293D] font-semibold">
          Conheça também os kits
        </p>
        <h2 className="text-lg font-bold text-foreground mt-1">
          Kits Crocá com desconto progressivo real
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {featured.map((kit) => (
          <Link
            key={kit.id}
            to={`/produto/${kit.handle}`}
            className="bg-white border border-border rounded-xl overflow-hidden hover:shadow-md transition-shadow block"
          >
            <div className="relative aspect-square bg-[#FAF6F2]">
              <img src={kit.image} alt={kit.name} className="w-full h-full object-cover" />
              <span className="absolute top-2 left-2 bg-[#B8293D] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                -{kit.discountPercent}% OFF
              </span>
            </div>
            <div className="p-3 space-y-1">
              <p className="text-xs font-bold text-foreground line-clamp-1">{kit.name}</p>
              <div className="flex items-baseline gap-1.5">
                <span className="text-[11px] text-muted-foreground line-through">
                  {formatPrice(kit.originalPrice.toFixed(2))}
                </span>
                <span className="text-sm font-extrabold text-foreground">
                  {formatPrice(kit.price.toFixed(2))}
                </span>
              </div>
              <p className="text-[10px] text-muted-foreground">
                5x de {calculateInstallments(kit.price.toFixed(2), 5)} sem juros
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
