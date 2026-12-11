import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from '@/lib/router';
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  Minus,
  Plus,
  Truck,
  CreditCard,
  ShieldCheck,
  Package,
  Check,
  ShoppingBag,
} from 'lucide-react';
import { toast } from 'sonner';
import { Header } from '@/components/store/Header';
import { Footer } from '@/components/store/Footer';
import { Button } from '@/components/ui/button';
import {
  fetchProductByHandle,
  formatPrice,
  calculateDiscount,
  calculateInstallments,
  ShopifyProduct,
} from '@/lib/shopify';
import { CROCA_FLAVORS, CROCA_KITS } from '@/data/crocaProducts';
import { useCartStore } from '@/stores/cartStore';
import { RelatedProducts } from '@/components/store/RelatedProducts';
import { ProductReviews } from '@/components/store/ProductReviews';

export default function ProductDetail() {
  const { handle } = useParams<{ handle: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<ShopifyProduct['node'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [cep, setCep] = useState('');
  const [loadingCep, setLoadingCep] = useState(false);
  const [cepCity, setCepCity] = useState<string | null>(null);

  const customKitMeta = CROCA_KITS.find((k) => k.handle === handle);
  const [customFlavors, setCustomFlavors] = useState<string[]>([]);

  const { addItem, setOpen } = useCartStore();

  useEffect(() => {
    if (!handle) return;
    setLoading(true);
    setSelectedImage(0);
    setQuantity(1);
    fetchProductByHandle(handle)
      .then((data) => {
        setProduct(data);
        const kit = CROCA_KITS.find((k) => k.handle === handle);
        if (kit?.customizable) {
          const defaults =
            kit.packs === 5
              ? ['Ao Leite', 'Branco', 'Rubi', 'Limão Siciliano', '70% Cacau']
              : ['Ao Leite', 'Branco', 'Rubi'];
          setCustomFlavors(defaults);
        } else {
          setCustomFlavors([]);
        }
      })
      .finally(() => setLoading(false));
  }, [handle]);

  const handleCalculateShipping = async () => {
    const clean = cep.replace(/\D/g, '');
    if (clean.length !== 8) {
      toast.error('Digite um CEP válido com 8 dígitos.');
      return;
    }
    setLoadingCep(true);
    try {
      const res = await fetch(`https://viacep.com.br/ws/${clean}/json/`);
      const data = await res.json();
      if (data.erro) {
        toast.error('CEP não encontrado.');
        setCepCity(null);
      } else {
        setCepCity(`${data.localidade} – ${data.uf}`);
      }
    } catch {
      toast.error('Não foi possível consultar o CEP.');
    } finally {
      setLoadingCep(false);
    }
  };

  const handleAddToCart = (goToCheckout = false) => {
    if (!product) return;
    const variant = product.variants.edges[0]?.node;
    if (!variant) return;

    const customLabel = customFlavors.length > 0 ? customFlavors.join(' + ') : '';
    const variantId = customLabel ? `${variant.id}::${customLabel}` : variant.id;

    addItem({
      product: { node: product },
      variantId,
      variantTitle: customLabel || variant.title,
      price: variant.price,
      quantity,
      selectedOptions: customLabel
        ? [{ name: 'Sabores escolhidos', value: customLabel }]
        : variant.selectedOptions,
    });

    toast.success(`${product.title} adicionado à sacola!`);
    if (goToCheckout) {
      navigate('/checkout');
    } else {
      setOpen(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-24 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
          <h1 className="text-2xl font-bold">Produto não encontrado</h1>
          <Link to="/produtos" className="underline text-sm font-semibold">
            Voltar ao catálogo Crocá
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const images = product.images.edges.map((e) => e.node);
  const price = parseFloat(product.priceRange.minVariantPrice.amount);
  const compareAtRaw = product.compareAtPriceRange?.minVariantPrice.amount;
  const compareAtPrice = compareAtRaw ? parseFloat(compareAtRaw) : 0;
  const hasDiscount = compareAtPrice > price;
  const discountPercent = hasDiscount
    ? calculateDiscount(compareAtPrice.toFixed(2), price.toFixed(2))
    : 0;
  const isZeroSugarVegan = (product.tags || []).some(
    (t) => t.toLowerCase() === 'zero' || t.toLowerCase().includes('zero açúcar'),
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="max-w-7xl mx-auto px-4 md:px-10 py-8 md:py-12">
        {/* Breadcrumb */}
        <nav className="text-xs text-muted-foreground mb-6 flex items-center gap-2">
          <Link to="/" className="hover:text-foreground">
            Início
          </Link>
          <span>/</span>
          <Link
            to={product.productType === 'Kits' ? '/produtos?type=kits' : '/produtos?type=sabores'}
            className="hover:text-foreground"
          >
            {product.productType || 'Produtos'}
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium truncate">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative aspect-square bg-[#FAF6F2] rounded-2xl overflow-hidden border border-border">
              {images[selectedImage] && (
                <img
                  src={images[selectedImage].url}
                  alt={images[selectedImage].altText || product.title}
                  className="w-full h-full object-cover"
                />
              )}
              {hasDiscount && (
                <span className="absolute top-3 left-3 bg-[#B8293D] text-white text-xs font-bold px-3 py-1 rounded-full">
                  -{discountPercent}% OFF
                </span>
              )}
              {isZeroSugarVegan && (
                <span className="absolute top-3 right-3 bg-emerald-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Zero Açúcar & Vegano
                </span>
              )}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedImage((prev) => (prev - 1 + images.length) % images.length)
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-sm"
                    aria-label="Imagem anterior"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedImage((prev) => (prev + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-sm"
                    aria-label="Próxima imagem"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2.5">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all bg-[#FAF6F2] ${
                      selectedImage === idx
                        ? 'border-foreground'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.altText || product.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info & Purchase Box */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B8293D] font-semibold">
                {product.productType === 'Kits' ? 'Kit Oficial Crocá' : 'Pacote Selado · 250 g'}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">
                {product.title}
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            </div>

            {/* Real Exact Pricing */}
            <div className="bg-[#FAF6F2] border border-border rounded-2xl p-5 space-y-1.5">
              <div className="flex items-baseline gap-3 flex-wrap">
                {hasDiscount && (
                  <span className="text-base text-muted-foreground line-through">
                    {formatPrice(compareAtPrice.toFixed(2))}
                  </span>
                )}
                <span className="text-3xl font-extrabold text-foreground">
                  {formatPrice(price.toFixed(2))}
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                  no Pix ou no cartão
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Mesmo preço no Pix e no cartão · Até{' '}
                <strong className="text-foreground">
                  5x de {calculateInstallments(price.toFixed(2), 5)} sem juros
                </strong>
              </p>
              {customKitMeta && (
                <p className="text-xs font-semibold text-[#B8293D] pt-1">
                  Sai por {formatPrice(customKitMeta.unitPrice.toFixed(2))} por pacote de 250 g (
                  {customKitMeta.discountPercent}% OFF real)
                </p>
              )}
            </div>

            {/* Included Flavors (for fixed kits) */}
            {customKitMeta?.includedFlavors && (
              <div className="border border-border rounded-xl p-4 space-y-2 bg-white">
                <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Sabores incluídos neste kit ({customKitMeta.packs} × 250 g)
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-muted-foreground">
                  {customKitMeta.includedFlavors.map((flav) => (
                    <li key={flav} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>1× {flav} (250 g)</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Custom Flavor Pickers (for Leve 3 / Leve 5) */}
            {customKitMeta?.customizable && customFlavors.length > 0 && (
              <div className="border border-border rounded-xl p-4 space-y-3 bg-white">
                <p className="text-xs font-bold uppercase tracking-wider text-foreground">
                  Escolha os sabores do seu kit (pode repetir)
                </p>
                {customFlavors.map((selected, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <label className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                      Pacote {idx + 1}
                    </label>
                    <select
                      value={selected}
                      onChange={(e) => {
                        const next = [...customFlavors];
                        next[idx] = e.target.value;
                        setCustomFlavors(next);
                      }}
                      className="flex-1 h-10 rounded-lg border border-border bg-[#FAF6F2] px-3 text-sm text-foreground"
                    >
                      {CROCA_FLAVORS.map((f) => (
                        <option key={f.id} value={f.shortName}>
                          {f.shortName}
                          {f.zeroSugarVegan ? ' (Zero Açúcar & Vegano)' : ''}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}

            {/* Quantity & Buy Actions */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center justify-between border border-border rounded-full px-3 h-12 w-32 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-1.5 hover:opacity-60"
                    aria-label="Diminuir"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-semibold text-sm">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-1.5 hover:opacity-60"
                    aria-label="Aumentar"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <Button
                  type="button"
                  onClick={() => handleAddToCart(false)}
                  className="flex-1 h-12 rounded-full bg-[#1C1412] hover:bg-[#332420] text-white font-semibold text-sm gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Adicionar à sacola · {formatPrice((price * quantity).toFixed(2))}
                </Button>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={() => handleAddToCart(true)}
                className="w-full h-11 rounded-full font-semibold text-sm border-foreground text-foreground hover:bg-foreground hover:text-background"
              >
                Comprar agora e ir para o checkout
              </Button>
            </div>

            {/* Shipping Calculator */}
            <div className="border border-border rounded-xl p-4 space-y-3 bg-white">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-foreground">
                <Truck className="w-4 h-4 text-[#B8293D]" />
                <span>Frete e prazo de entrega</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Despacho de São Paulo – SP em até 24h úteis após confirmação do pagamento.
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Digite seu CEP (ex: 03045-000)"
                  value={cep}
                  onChange={(e) => setCep(e.target.value.replace(/\D/g, '').slice(0, 8))}
                  className="flex-1 h-10 px-3 text-sm border border-border rounded-lg"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCalculateShipping}
                  disabled={loadingCep}
                  className="h-10 rounded-lg text-xs font-semibold"
                >
                  {loadingCep ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Calcular'}
                </Button>
              </div>

              <div className="space-y-1.5 text-xs pt-1">
                {cepCity && (
                  <p className="font-semibold text-foreground pb-1">Entrega para {cepCity}:</p>
                )}
                <div className="flex justify-between py-1.5 border-b border-border/60">
                  <span>
                    <strong className="text-foreground">Correios Grátis</strong> (Econômico · 11 a 14 dias úteis)
                  </span>
                  <span className="font-bold text-emerald-700">Grátis</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-border/60">
                  <span>
                    <strong className="text-foreground">Correios SEDEX</strong> (9 a 12 dias úteis)
                  </span>
                  <span className="font-medium text-foreground">R$ 18,90</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span>
                    <strong className="text-foreground">Correios Expresso</strong> (6 a 8 dias úteis)
                  </span>
                  <span className="font-medium text-foreground">R$ 29,90</span>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#FAF6F2] rounded-xl p-3 space-y-1">
                <Package className="w-5 h-5 mx-auto text-foreground" />
                <p className="text-[11px] font-bold">Pacote selado 250 g</p>
                <p className="text-[10px] text-muted-foreground">Rotulagem completa</p>
              </div>
              <div className="bg-[#FAF6F2] rounded-xl p-3 space-y-1">
                <CreditCard className="w-5 h-5 mx-auto text-foreground" />
                <p className="text-[11px] font-bold">Pix ou até 5x</p>
                <p className="text-[10px] text-muted-foreground">Pelo mesmo preço</p>
              </div>
              <div className="bg-[#FAF6F2] rounded-xl p-3 space-y-1">
                <ShieldCheck className="w-5 h-5 mx-auto text-foreground" />
                <p className="text-[11px] font-bold">Garantia CDC</p>
                <p className="text-[10px] text-muted-foreground">7 dias p/ arrependimento</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-16">
          <RelatedProducts title="Experimente também outros sabores e kits" excludeHandle={handle} />
        </div>

        {/* Reviews */}
        <div className="mt-12">
          <ProductReviews />
        </div>
      </main>

      <Footer />
    </div>
  );
}
