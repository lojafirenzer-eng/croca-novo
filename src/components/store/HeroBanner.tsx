import { useState } from 'react';
import { Link } from '@/lib/router';
import { Check, Minus, Plus, ShoppingBag, Truck, CreditCard, ShieldCheck } from 'lucide-react';
import { CROCA_FLAVORS, UNIT_PRICE } from '@/data/crocaProducts';
import { fetchProductByHandle, formatPrice } from '@/lib/shopify';
import { useCartStore } from '@/stores/cartStore';
import { toast } from 'sonner';

export function HeroBanner() {
  const [selectedFlavorIdx, setSelectedFlavorIdx] = useState<number | null>(null);
  const [showPackaging, setShowPackaging] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const { addItem, setOpen } = useCartStore();

  const activeFlavor =
    selectedFlavorIdx !== null ? CROCA_FLAVORS[selectedFlavorIdx] : CROCA_FLAVORS[0];

  const heroImage =
    selectedFlavorIdx !== null
      ? showPackaging
        ? activeFlavor.packagingImage
        : activeFlavor.image
      : showPackaging
        ? '/images/croca/hero-7-sabores.webp'
        : '/images/croca/detalhe-textura.webp';

  const handleSelectFlavor = (idx: number) => {
    setSelectedFlavorIdx(idx);
    setShowPackaging(false);
  };

  const handleQuickBuy = async () => {
    const productNode = await fetchProductByHandle(activeFlavor.handle);
    if (!productNode) return;
    const variant = productNode.variants.edges[0]?.node;
    if (!variant) return;

    addItem({
      product: { node: productNode },
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity,
      selectedOptions: variant.selectedOptions,
    });
    toast.success(`${activeFlavor.name} adicionado à sacola!`);
    setOpen(true);
  };

  return (
    <section className="w-full bg-[#FAF6F2] border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-8 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Real Product First + Packaging Toggle */}
          <div className="lg:col-span-6 order-1 space-y-3">
            <div className="relative bg-white rounded-2xl overflow-hidden border border-border/70 shadow-sm aspect-square">
              <img
                src={heroImage}
                alt={
                  selectedFlavorIdx !== null
                    ? `${activeFlavor.name}${showPackaging ? ' — embalagem 250 g' : ' — morango liofilizado real por dentro'}`
                    : showPackaging
                      ? 'Linha completa Crocá com os 7 sabores em pacotes de 250 g'
                      : 'Morangos inteiros liofilizados cobertos com chocolate Crocá — produto real por dentro'
                }
                className="w-full h-full object-cover transition-all duration-300"
              />
              {activeFlavor.zeroSugarVegan && selectedFlavorIdx !== null && (
                <span className="absolute top-3 left-3 bg-emerald-700 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                  Zero Açúcar & Vegano
                </span>
              )}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <div className="inline-flex items-center p-1 bg-black/75 backdrop-blur-sm rounded-full">
                  <button
                    type="button"
                    onClick={() => setShowPackaging(false)}
                    className={`px-3 py-1 text-[11px] font-semibold rounded-full transition-colors cursor-pointer ${
                      !showPackaging ? 'bg-white text-black' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    Produto real
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPackaging(true)}
                    className={`px-3 py-1 text-[11px] font-semibold rounded-full transition-colors cursor-pointer ${
                      showPackaging ? 'bg-white text-black' : 'text-white/85 hover:text-white'
                    }`}
                  >
                    Embalagem 250 g
                  </button>
                </div>
                {selectedFlavorIdx !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFlavorIdx(null);
                      setShowPackaging(false);
                    }}
                    className="bg-black/75 hover:bg-black text-white text-[11px] font-medium px-3 py-1.5 rounded-full transition-colors cursor-pointer"
                  >
                    Ver todos
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Product Details & Direct Selector */}
          <div className="lg:col-span-6 order-2 space-y-5">
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-[0.22em] text-neutral-500 font-semibold">
                Morango inteiro liofilizado · 7 sabores · 250 g
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
                Morango que <span className="text-[#B8293D]">estala</span>, chocolate que derrete.
              </h1>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
                Morango inteiro liofilizado e crocante dentro de uma casquinha de chocolate. Pacote selado de 250 g com ingredientes, tabela nutricional e alergênicos no rótulo.
              </p>
            </div>

            {/* Real Price Box — Same on Pix & 5x Card */}
            <div className="bg-white border border-border rounded-xl p-4 sm:p-5 space-y-1.5">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="text-3xl font-extrabold text-foreground">
                  {formatPrice(UNIT_PRICE.toString())}
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  por pacote de 250 g · no Pix ou no cartão
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Mesmo preço no Pix e no cartão · Até <strong className="text-foreground">5x de R$ 7,18 sem juros</strong>
              </p>
            </div>

            {/* Interactive 7 Flavors Picker */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Sabor selecionado:{' '}
                  <span className="text-foreground font-bold">{activeFlavor.shortName}</span>
                </p>
                <Link
                  to={`/produto/${activeFlavor.handle}`}
                  className="text-xs underline text-muted-foreground hover:text-foreground"
                >
                  Ver detalhes do sabor
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {CROCA_FLAVORS.map((flavor, idx) => {
                  const isSelected = (selectedFlavorIdx ?? 0) === idx;
                  return (
                    <button
                      key={flavor.id}
                      type="button"
                      onClick={() => handleSelectFlavor(idx)}
                      className={`text-left px-3 py-2 rounded-lg border text-xs transition-all flex items-center gap-2 cursor-pointer ${
                        isSelected
                          ? 'border-foreground bg-foreground text-background font-semibold shadow-sm'
                          : 'border-border bg-white text-foreground hover:border-foreground/50'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0 border border-black/15"
                        style={{ backgroundColor: flavor.accentColor }}
                      />
                      <span className="truncate">
                        {flavor.shortName}
                        {flavor.zeroSugarVegan && (
                          <span className="block text-[9px] opacity-80 font-normal">
                            Zero & Vegano
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + CTA */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <div className="inline-flex items-center justify-between border border-border bg-white rounded-full px-3 h-12 sm:w-32 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-1.5 text-foreground hover:opacity-60"
                  aria-label="Diminuir quantidade"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-semibold text-sm">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="p-1.5 text-foreground hover:opacity-60"
                  aria-label="Aumentar quantidade"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleQuickBuy}
                className="flex-1 h-12 bg-[#1C1412] hover:bg-[#332420] text-white rounded-full font-semibold text-sm tracking-wide flex items-center justify-center gap-2 transition-colors px-6 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                Comprar agora · {formatPrice((UNIT_PRICE * quantity).toFixed(2))}
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-foreground shrink-0" />
                <span>Correios Grátis p/ todo o Brasil</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-foreground shrink-0" />
                <span>Pix ou 5x de R$ 7,18 sem juros</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-foreground shrink-0" />
                <span>Despacho em até 24h úteis (SP)</span>
              </div>
            </div>

            <div className="pt-1">
              <a
                href="#kits-croca"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8293D] hover:underline"
              >
                <Check className="w-3.5 h-3.5" />
                Economize até 20% OFF nos Kits e combinações progressivas →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
