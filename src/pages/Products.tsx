import { useEffect, useState, useMemo } from 'react';
import { useSearchParams } from '@/lib/router';
import { Header } from '@/components/store/Header';
import { Footer } from '@/components/store/Footer';
import { ProductCard } from '@/components/store/ProductCard';
import { fetchProducts, ShopifyProduct } from '@/lib/shopify';
import { Search } from 'lucide-react';

type FilterTab = 'todos' | 'sabores' | 'kits' | 'zero';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const typeParam = (searchParams.get('type') || 'todos').toLowerCase();
  const searchParam = searchParams.get('search') || '';
  const [localSearch, setLocalSearch] = useState(searchParam);

  const activeTab: FilterTab =
    typeParam === 'sabores' || typeParam === 'kits' || typeParam === 'zero'
      ? typeParam
      : 'todos';

  useEffect(() => {
    setLocalSearch(searchParam);
  }, [searchParam]);

  useEffect(() => {
    setLoading(true);
    fetchProducts(50)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return products.filter(({ node }) => {
      if (activeTab === 'sabores' && node.productType !== 'Sabores') return false;
      if (activeTab === 'kits' && node.productType !== 'Kits') return false;
      if (
        activeTab === 'zero' &&
        !(node.tags || []).some((t) => t.toLowerCase().includes('zero'))
      ) {
        return false;
      }

      if (searchParam.trim()) {
        const q = searchParam
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase();
        const hay = `${node.title} ${node.description} ${(node.tags || []).join(' ')}`
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [products, activeTab, searchParam]);

  const handleTabChange = (tab: FilterTab) => {
    const next: Record<string, string> = {};
    if (tab !== 'todos') next.type = tab;
    if (searchParam) next.search = searchParam;
    setSearchParams(next);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (activeTab !== 'todos') next.type = activeTab;
    if (localSearch.trim()) next.search = localSearch.trim();
    setSearchParams(next);
  };

  const tabs: Array<{ id: FilterTab; label: string }> = [
    { id: 'todos', label: 'Todos' },
    { id: 'sabores', label: '7 Sabores (250 g)' },
    { id: 'kits', label: 'Kits (até 20% OFF)' },
    { id: 'zero', label: 'Zero Açúcar & Vegano' },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-10 py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#B8293D] font-semibold mb-1.5">
              Catálogo Oficial Crocá
            </p>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              {activeTab === 'sabores'
                ? 'Os 7 Sabores Oficiais (250 g)'
                : activeTab === 'kits'
                  ? 'Kits com Desconto Progressivo'
                  : activeTab === 'zero'
                    ? 'Linha Zero Açúcar & Vegana'
                    : 'Todos os Produtos Crocá'}
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Morango inteiro liofilizado com chocolate · Correios Grátis para todo o Brasil.
            </p>
          </div>

          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Buscar sabor ou kit..."
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-border rounded-full bg-white focus:outline-none focus:ring-2 focus:ring-foreground"
            />
          </form>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#1C1412] text-white'
                  : 'bg-[#FAF6F2] text-foreground border border-border hover:border-foreground/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="space-y-3 animate-pulse">
                <div className="aspect-square bg-muted rounded-xl" />
                <div className="h-4 bg-muted rounded w-3/4" />
                <div className="h-4 bg-muted rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 border border-border rounded-2xl bg-[#FAF6F2]">
            <p className="text-base font-semibold text-foreground mb-2">
              Nenhum produto encontrado para sua busca.
            </p>
            <button
              type="button"
              onClick={() => setSearchParams({})}
              className="text-xs font-semibold underline text-[#B8293D]"
            >
              Limpar filtros e ver todo o catálogo Crocá
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
            {filtered.map((product) => (
              <ProductCard key={product.node.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
