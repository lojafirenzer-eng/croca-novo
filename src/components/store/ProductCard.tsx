import { Link } from '@/lib/router';
import { ShopifyProduct, formatPrice, calculateDiscount, calculateInstallments } from '@/lib/shopify';

interface ProductCardProps {
  product: ShopifyProduct;
  onAddClick?: (product: ShopifyProduct) => void;
}

export function ProductCard({ product }: ProductCardProps) {
  const { node } = product;
  const price = parseFloat(node.priceRange.minVariantPrice.amount);
  const compareAtRaw = node.compareAtPriceRange?.minVariantPrice.amount;
  const compareAtPrice = compareAtRaw ? parseFloat(compareAtRaw) : 0;
  const hasRealKitDiscount = compareAtPrice > price;
  const discountPercent = hasRealKitDiscount
    ? calculateDiscount(compareAtPrice.toFixed(2), price.toFixed(2))
    : 0;

  const isZeroSugarVegan = (node.tags || []).some(
    (t) => t.toLowerCase() === 'zero' || t.toLowerCase().includes('zero açúcar'),
  );

  const firstImage = node.images.edges[0]?.node;
  const secondImage = node.images.edges[1]?.node;

  return (
    <Link to={`/produto/${node.handle}`} className="product-card group block">
      <div className="product-card-image rounded-xl bg-[#FAF6F2] border border-border/60">
        {firstImage ? (
          <>
            <img
              src={firstImage.url}
              alt={firstImage.altText || node.title}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                secondImage ? 'group-hover:opacity-0' : ''
              }`}
              loading="lazy"
            />
            {secondImage && (
              <img
                src={secondImage.url}
                alt={secondImage.altText || node.title}
                className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                loading="lazy"
              />
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted text-muted-foreground text-xs">
            Sem imagem
          </div>
        )}

        {hasRealKitDiscount && discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-[#B8293D] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
            -{discountPercent}% OFF
          </span>
        )}

        {isZeroSugarVegan && (
          <span className="absolute top-2.5 right-2.5 bg-emerald-700 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full">
            Zero Açúcar & Vegano
          </span>
        )}
      </div>

      <div className="product-card-info pt-3 space-y-1">
        <h3 className="product-card-title text-sm font-semibold text-foreground leading-snug">
          {node.title}
        </h3>

        <div className="product-card-prices flex items-baseline gap-2">
          {hasRealKitDiscount && (
            <span className="product-card-original-price text-xs text-muted-foreground line-through">
              {formatPrice(compareAtPrice.toFixed(2))}
            </span>
          )}
          <span className="product-card-price text-base font-bold text-foreground">
            {formatPrice(price.toFixed(2))}
          </span>
        </div>

        <p className="product-card-installments text-[11px] text-muted-foreground">
          Pix ou 5x de {calculateInstallments(price.toFixed(2), 5)} sem juros
        </p>
      </div>
    </Link>
  );
}
