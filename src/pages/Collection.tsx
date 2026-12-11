import { useEffect, useState } from 'react';
import { useParams } from '@/lib/router';
import { Header } from '@/components/store/Header';
import { Footer } from '@/components/store/Footer';
import { ProductCard } from '@/components/store/ProductCard';
import { fetchCollectionProducts, ShopifyProduct } from '@/lib/shopify';

export default function Collection() {
  const { slug } = useParams<{ slug?: string }>();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const handle = slug || 'todos';

  useEffect(() => {
    setLoading(true);
    fetchCollectionProducts(handle, 50)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, [handle]);

  const titleMap: Record<string, string> = {
    sabores: 'Os 7 Sabores Crocá (250 g)',
    kits: 'Kits com Desconto Progressivo',
    zero: 'Linha Zero Açúcar & Vegana',
    todos: 'Linha Completa Crocá',
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-10 py-10">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B8293D] font-semibold mb-1.5">
            Coleção Crocá
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {titleMap[handle] || 'Linha Completa Crocá'}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Morango inteiro liofilizado e crocante coberto com chocolate · Correios Grátis para todo o Brasil.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-3 animate-pulse">
                <div className="aspect-square bg-muted rounded-xl" />
                <div className="h-4 bg-muted rounded w-3/4" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
            {products.map((product) => (
              <ProductCard key={product.node.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
