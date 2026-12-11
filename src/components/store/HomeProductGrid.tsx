import { useEffect, useState } from 'react';
import { fetchProducts, ShopifyProduct } from '@/lib/shopify';
import { ProductCard } from './ProductCard';

interface HomeProductGridProps {
  collectionFilter?: 'sabores' | 'kits' | 'all';
}

export function HomeProductGrid({ collectionFilter = 'all' }: HomeProductGridProps) {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);

  useEffect(() => {
    const query =
      collectionFilter === 'sabores'
        ? 'product_type:Sabores'
        : collectionFilter === 'kits'
          ? 'product_type:Kits'
          : undefined;
    fetchProducts(20, query).then(setProducts);
  }, [collectionFilter]);

  return (
    <section className="max-w-7xl mx-auto px-4 md:px-10 py-10">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.node.id} product={product} />
        ))}
      </div>
    </section>
  );
}
