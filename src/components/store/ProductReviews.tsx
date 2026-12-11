import { useState } from 'react';
import { Star, ThumbsUp, CheckCircle2 } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  content: string;
  helpful: number;
  verified: boolean;
  productName: string;
}

const crocaReviews: Review[] = [
  {
    id: '1',
    author: 'CAMILA M.',
    rating: 5,
    date: '14 de Novembro de 2026',
    content:
      'O estalo na primeira mordida é viciante! O morango liofilizado é super crocante e o azedinho equilibra perfeitamente o chocolate ao leite.',
    helpful: 14,
    verified: true,
    productName: 'Crocá Ao Leite — 250 g',
  },
  {
    id: '2',
    author: 'RAFAELA S.',
    rating: 5,
    date: '08 de Novembro de 2026',
    content:
      'Comprei o Trio Favoritos e chegou super rápido aqui em Curitiba. O Rubi virou meu favorito disparado!',
    helpful: 11,
    verified: true,
    productName: 'Trio Favoritos (3 × 250 g)',
  },
  {
    id: '3',
    author: 'LUCAS A.',
    rating: 5,
    date: '02 de Novembro de 2026',
    content:
      'Finalmente um chocolate vegano e zero açúcar que entrega crocância de verdade. O Preto Zero Açúcar & Vegano surpreendeu demais.',
    helpful: 9,
    verified: true,
    productName: 'Crocá Preto Zero Açúcar & Vegano — 250 g',
  },
  {
    id: '4',
    author: 'MARIANA T.',
    rating: 5,
    date: '27 de Outubro de 2026',
    content:
      'Peguei a Degustação 7 Sabores para dividir com a família no café da tarde e não sobrou um pacote. Limão Siciliano e 70% Cacau são perfeitos.',
    helpful: 12,
    verified: true,
    productName: 'Degustação 7 Sabores (7 × 250 g)',
  },
  {
    id: '5',
    author: 'FERNANDA P.',
    rating: 5,
    date: '19 de Outubro de 2026',
    content:
      'Embalagem stand-up super prática e bem selada, levei na bolsa na viagem e manteve toda a crocância.',
    helpful: 7,
    verified: true,
    productName: 'Crocá Branco — 250 g',
  },
];

export function ProductReviews() {
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});

  return (
    <section className="border-t border-border pt-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-foreground">Avaliações de quem já provou Crocá</h2>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-sm font-semibold text-foreground">4.9</span>
            <span className="text-xs text-muted-foreground">({crocaReviews.length} avaliações verificadas)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {crocaReviews.map((review) => {
          const voted = Boolean(helpfulVotes[review.id]);
          return (
            <div
              key={review.id}
              className="border border-border rounded-xl p-5 bg-white space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground">{review.author}</span>
                  {review.verified && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Compra verificada
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-muted-foreground">{review.date}</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">{review.productName}</span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>

              <button
                type="button"
                onClick={() =>
                  setHelpfulVotes((prev) => ({ ...prev, [review.id]: !prev[review.id] }))
                }
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <ThumbsUp className={`w-3.5 h-3.5 ${voted ? 'text-foreground fill-foreground' : ''}`} />
                <span>Útil ({review.helpful + (voted ? 1 : 0)})</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
