import { Star, ShieldCheck } from 'lucide-react';

const reviews = [
  {
    name: 'Juliana R.',
    city: 'São Paulo – SP',
    text: 'Chegou no dia seguinte, super bem embalado. O morango realmente estala na mordida!',
  },
  {
    name: 'Pedro H.',
    city: 'Belo Horizonte – MG',
    text: 'Pedi o kit Degustação 7 Sabores com frete grátis pelos Correios e amei todos, principalmente 70% Cacau e Rubi.',
  },
];

export function CheckoutReviews() {
  return (
    <div className="space-y-3 pt-4">
      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
        <ShieldCheck className="w-4 h-4 text-emerald-700" />
        <span>Avaliações verificadas de clientes Crocá</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {reviews.map((r) => (
          <div key={r.name} className="bg-[#FAF6F2] border border-border rounded-xl p-3.5 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">{r.name}</span>
              <span className="text-[10px] text-muted-foreground">{r.city}</span>
            </div>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
