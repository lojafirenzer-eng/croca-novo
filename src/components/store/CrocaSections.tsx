import { useState } from 'react';
import { Link } from '@/lib/router';
import { Check, ShoppingBag, Sparkles, Truck, ShieldCheck, Package } from 'lucide-react';
import {
  CROCA_FLAVORS,
  CROCA_KITS,
  FREEZE_DRYING_STEPS,
  COMPARISON_ROWS,
  CROCA_FAQ,
} from '@/data/crocaProducts';
import { fetchProductByHandle, formatPrice, calculateInstallments } from '@/lib/shopify';
import { useCartStore } from '@/stores/cartStore';
import { toast } from 'sonner';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function CrocaSections() {
  const { addItem, setOpen } = useCartStore();

  // Custom Kit "Leve 3, você escolhe" (10% OFF · R$ 96,90)
  const [pack3Selections, setPack3Selections] = useState<string[]>([
    'Ao Leite',
    'Branco',
    'Rubi',
  ]);

  // Custom Kit "Leve 5, você escolhe" (15% OFF · R$ 152,53)
  const [pack5Selections, setPack5Selections] = useState<string[]>([
    'Ao Leite',
    'Branco',
    'Rubi',
    'Limão Siciliano',
    '70% Cacau',
  ]);

  const handleAddByHandle = async (handle: string, label: string, customOptionsText?: string) => {
    const productNode = await fetchProductByHandle(handle);
    if (!productNode) return;
    const variant = productNode.variants.edges[0]?.node;
    if (!variant) return;

    const variantId = customOptionsText
      ? `${variant.id}::${customOptionsText}`
      : variant.id;

    addItem({
      product: { node: productNode },
      variantId,
      variantTitle: customOptionsText || variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: customOptionsText
        ? [{ name: 'Sabores escolhidos', value: customOptionsText }]
        : variant.selectedOptions,
    });
    toast.success(`${label} adicionado à sacola!`);
    setOpen(true);
  };

  const fixedKits = CROCA_KITS.filter((k) => !k.customizable);

  return (
    <div className="bg-background">
      {/* ─── 1. TRANSPARÊNCIA CROCÁ ─── */}
      <section className="max-w-7xl mx-auto px-4 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-border rounded-xl p-6 bg-white space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#B8293D]">
              01 · Processo real
            </span>
            <h3 className="text-base font-bold text-foreground">Liofilização sem cozimento</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Morangos inteiros passam por liofilização em baixa pressão, preservando formato e sabor natural antes da cobertura de chocolate.
            </p>
          </div>
          <div className="border border-border rounded-xl p-6 bg-white space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#B8293D]">
              02 · Rótulo transparente
            </span>
            <h3 className="text-base font-bold text-foreground">Pacote selado de 250 g</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Cada pacote traz peso líquido, lista completa de ingredientes, tabela nutricional, avisos de alergênicos, validade e conservação.
            </p>
          </div>
          <div className="border border-border rounded-xl p-6 bg-white space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#B8293D]">
              03 · Compra protegida
            </span>
            <h3 className="text-base font-bold text-foreground">Correios Grátis para o Brasil</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Despacho de São Paulo – SP em até 24h úteis com código de rastreio e direito de arrependimento em até 7 dias (art. 49 do CDC).
            </p>
          </div>
        </div>
      </section>

      {/* ─── 2. OS 7 SABORES OFICIAIS ─── */}
      <section id="sabores-croca" className="max-w-7xl mx-auto px-4 md:px-10 py-10 md:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#B8293D] font-semibold mb-1.5">
              Linha Oficial · 250 g
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Os 7 sabores da Crocá
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              R$ 35,89 por pacote no Pix ou em até 5x de R$ 7,18 sem juros.
            </p>
          </div>
          <Link
            to="/produtos?type=sabores"
            className="text-xs font-semibold uppercase tracking-widest underline underline-offset-4 text-foreground hover:opacity-70"
          >
            Ver todos os sabores
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {CROCA_FLAVORS.map((flavor) => (
            <div
              key={flavor.id}
              className="group border border-border rounded-2xl overflow-hidden bg-white flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div>
                <Link to={`/produto/${flavor.handle}`} className="block relative aspect-square bg-white overflow-hidden">
                  <img
                    src={flavor.image}
                    alt={`${flavor.name} — produto real por dentro`}
                    className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-0"
                    loading="lazy"
                  />
                  <img
                    src={flavor.packagingImage}
                    alt={`${flavor.name} — embalagem 250 g`}
                    className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    loading="lazy"
                  />
                  {flavor.badge && (
                    <span className="absolute top-2.5 left-2.5 bg-emerald-700 text-white text-[10px] font-semibold px-2.5 py-1 rounded-full z-10">
                      {flavor.badge}
                    </span>
                  )}
                </Link>
                <div className="p-4 space-y-1.5">
                  <Link to={`/produto/${flavor.handle}`} className="block">
                    <h3 className="font-bold text-sm md:text-base text-foreground group-hover:underline">
                      {flavor.shortName}
                    </h3>
                  </Link>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {flavor.subtitle}
                  </p>
                  <div className="pt-1">
                    <p className="text-base font-extrabold text-foreground">
                      {formatPrice(flavor.price.toFixed(2))}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      250 g · Pix ou 5x de {calculateInstallments(flavor.price.toFixed(2), 5)}
                    </p>
                  </div>
                </div>
              </div>
              <div className="px-4 pb-4">
                <button
                  type="button"
                  onClick={() => handleAddByHandle(flavor.handle, flavor.name)}
                  className="w-full py-2.5 rounded-full bg-[#1C1412] hover:bg-[#332420] text-white text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Adicionar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 3. A EXPERIÊNCIA: UMA MORDIDA, TRÊS SENSAÇÕES ─── */}
      <section className="bg-[#FAF6F2] border-y border-border py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[#B8293D] font-semibold mb-2">
                  A experiência
                </p>
                <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground">
                  Uma mordida, três sensações.
                </h2>
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  Não é bombom, não é bala. É o morango inteiro, leve e crocante, dentro de uma casquinha de chocolate.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    n: '01',
                    title: 'O estalo',
                    desc: 'A primeira mordida quebra a cobertura e o morango crocante faz barulho.',
                  },
                  {
                    n: '02',
                    title: 'A fruta',
                    desc: 'O sabor azedinho do morango aparece e equilibra o doce do chocolate.',
                  },
                  {
                    n: '03',
                    title: 'O derreter',
                    desc: 'A cobertura derrete devagar e deixa vontade de pegar o próximo.',
                  },
                ].map((item) => (
                  <div key={item.n} className="flex gap-4 items-start bg-white p-4 rounded-xl border border-border/70">
                    <span className="text-xs font-extrabold text-[#B8293D] bg-[#B8293D]/10 px-2.5 py-1 rounded-md">
                      {item.n}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">{item.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden border border-border bg-white aspect-square">
                <img
                  src="/images/croca/pov-corte.webp"
                  alt="Morango liofilizado cortado ao meio com cobertura de chocolate"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="rounded-2xl overflow-hidden border border-border bg-white aspect-square">
                <img
                  src="/images/croca/detalhe-textura.webp"
                  alt="Textura crocante do morango liofilizado Crocá"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="col-span-2 rounded-2xl overflow-hidden border border-border bg-white aspect-[16/7]">
                <img
                  src="/images/croca/pov-sabores.webp"
                  alt="Variedade de sabores Crocá"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. PROCESSO DE LIOFILIZAÇÃO EM 4 ETAPAS ─── */}
      <section id="como-funciona" className="max-w-7xl mx-auto px-4 md:px-10 py-14 md:py-20">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B8293D] font-semibold mb-2">
            Como é feito
          </p>
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground">
            Do morango fresco ao crocante.
          </h2>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            O segredo da textura está na liofilização, um processo que retira a água da fruta em baixa pressão sem cozinhar.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FREEZE_DRYING_STEPS.map((item) => (
            <div
              key={item.step}
              className="border border-border rounded-2xl overflow-hidden bg-white flex flex-col"
            >
              <div className="aspect-[4/3] bg-[#FAF6F2] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={`${item.step} · ${item.title}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 bg-[#1C1412] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  {item.step}
                </span>
              </div>
              <div className="p-5 space-y-1.5 flex-1">
                <h3 className="text-base font-bold text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── 5. KITS COM DESCONTO PROGRESSIVO REAL ─── */}
      <section id="kits-croca" className="bg-[#FAF6F2] border-y border-border py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B8293D] font-semibold mb-2">
              Kits e combinações
            </p>
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground">
              Mais sabores, desconto progressivo real.
            </h2>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              Calculado sobre R$ 35,89 por pacote de 250 g: <strong>5% OFF em 2</strong>,{' '}
              <strong>10% OFF em 3</strong>, <strong>15% OFF em 5</strong> e{' '}
              <strong>20% OFF em 7</strong>. Todos os pedidos contam com Correios Grátis para todo o Brasil.
            </p>
          </div>

          {/* 6 Fixed Kits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {fixedKits.map((kit) => (
              <div
                key={kit.id}
                className="border border-border rounded-2xl bg-white overflow-hidden flex flex-col justify-between transition-shadow hover:shadow-md"
              >
                <div>
                  <Link to={`/produto/${kit.handle}`} className="group/kit block relative aspect-[4/3] bg-white overflow-hidden">
                    <img
                      src={kit.image}
                      alt={`${kit.name} — produto real por dentro`}
                      className="w-full h-full object-cover transition-opacity duration-300 group-hover/kit:opacity-0"
                      loading="lazy"
                    />
                    <img
                      src={kit.packagingImage}
                      alt={`${kit.name} — embalagens 250 g`}
                      className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover/kit:opacity-100 transition-opacity duration-300"
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
                      <span className="bg-[#B8293D] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                        -{kit.discountPercent}% OFF
                      </span>
                      <span className="bg-black/80 text-white text-[11px] font-medium px-2.5 py-1 rounded-full">
                        {kit.packs} × 250 g
                      </span>
                    </div>
                  </Link>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-700">
                      <Truck className="w-3.5 h-3.5" />
                      <span>Correios Grátis</span>
                    </div>
                    <Link to={`/produto/${kit.handle}`}>
                      <h3 className="text-lg font-bold text-foreground hover:underline">{kit.name}</h3>
                    </Link>
                    <p className="text-xs text-muted-foreground leading-relaxed">{kit.subtitle}</p>
                    <div className="pt-2 space-y-0.5">
                      <div className="flex items-baseline gap-2">
                        <span className="text-xs text-muted-foreground line-through">
                          {formatPrice(kit.originalPrice.toFixed(2))}
                        </span>
                        <span className="text-xl font-extrabold text-foreground">
                          {formatPrice(kit.price.toFixed(2))}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#B8293D]">
                        {formatPrice(kit.unitPrice.toFixed(2))} por pacote · até 5x de{' '}
                        {calculateInstallments(kit.price.toFixed(2), 5)}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => handleAddByHandle(kit.handle, kit.name)}
                    className="w-full py-3 rounded-full bg-[#1C1412] hover:bg-[#332420] text-white text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Adicionar kit à sacola
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 2 Customizable Kits: Leve 3 & Leve 5 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Leve 3, você escolhe */}
            <div className="border-2 border-foreground/15 rounded-2xl bg-white p-6 space-y-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="bg-[#B8293D] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                      -10% OFF
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">3 × 250 g</span>
                    <span className="text-xs font-medium text-emerald-700">· Correios Grátis</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#B8293D]" />
                    Leve 3, você escolhe
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Escolha o sabor de cada pacote. Pode repetir à vontade.
                  </p>
                </div>
                <img
                  src="/images/croca/pov-sabores.webp"
                  alt="Leve 3 Crocá — produto real"
                  className="w-16 h-16 rounded-xl object-cover border border-border shrink-0"
                />
              </div>

              <div className="space-y-3">
                {pack3Selections.map((selected, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <label className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                      Pacote {idx + 1}
                    </label>
                    <select
                      value={selected}
                      onChange={(e) => {
                        const next = [...pack3Selections];
                        next[idx] = e.target.value;
                        setPack3Selections(next);
                      }}
                      className="flex-1 h-10 rounded-lg border border-border bg-[#FAF6F2] px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground"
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

              <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-muted-foreground line-through">R$ 107,67</span>
                    <span className="text-2xl font-extrabold text-foreground">R$ 96,90</span>
                  </div>
                  <p className="text-xs text-[#B8293D] font-medium">R$ 32,30 por pacote</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleAddByHandle(
                      'kit-leve-3-voce-escolhe',
                      'Leve 3, você escolhe',
                      pack3Selections.join(' + '),
                    )
                  }
                  className="px-6 py-3 rounded-full bg-[#1C1412] hover:bg-[#332420] text-white text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Adicionar Trio Personalizado
                </button>
              </div>
            </div>

            {/* Leve 5, você escolhe */}
            <div className="border-2 border-foreground/15 rounded-2xl bg-white p-6 space-y-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="bg-[#B8293D] text-white text-xs font-bold px-2.5 py-0.5 rounded-full">
                      -15% OFF
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">5 × 250 g</span>
                    <span className="text-xs font-medium text-emerald-700">· Correios Grátis</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#B8293D]" />
                    Leve 5, você escolhe
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    Monte sua caixa com 5 pacotes (1,25 kg) e ganhe 15% OFF.
                  </p>
                </div>
                <img
                  src="/images/croca/detalhe-textura.webp"
                  alt="Leve 5 Crocá — produto real"
                  className="w-16 h-16 rounded-xl object-cover border border-border shrink-0"
                />
              </div>

              <div className="space-y-2.5">
                {pack5Selections.map((selected, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <label className="text-xs font-semibold text-muted-foreground w-20 shrink-0">
                      Pacote {idx + 1}
                    </label>
                    <select
                      value={selected}
                      onChange={(e) => {
                        const next = [...pack5Selections];
                        next[idx] = e.target.value;
                        setPack5Selections(next);
                      }}
                      className="flex-1 h-9 rounded-lg border border-border bg-[#FAF6F2] px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-foreground"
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

              <div className="pt-3 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-xs text-muted-foreground line-through">R$ 179,45</span>
                    <span className="text-2xl font-extrabold text-foreground">R$ 152,53</span>
                  </div>
                  <p className="text-xs text-[#B8293D] font-medium">R$ 30,51 por pacote</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleAddByHandle(
                      'kit-leve-5-voce-escolhe',
                      'Leve 5, você escolhe',
                      pack5Selections.join(' + '),
                    )
                  }
                  className="px-6 py-3 rounded-full bg-[#1C1412] hover:bg-[#332420] text-white text-xs font-semibold tracking-wide transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Adicionar Kit 5 Personalizado
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. TABELA COMPARATIVA: CROCÁ VS MORANGO FRESCO ─── */}
      <section className="max-w-5xl mx-auto px-4 md:px-10 py-14 md:py-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-[0.22em] text-[#B8293D] font-semibold mb-2">
            Diferenças de processo e conservação
          </p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
            Por que o Crocá é diferente do morango fresco com chocolate?
          </h2>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
            O morango fresco é perecível e refrigerado, enquanto o Crocá passa por liofilização para manter a crocância em temperatura ambiente.
          </p>
        </div>

        <div className="overflow-x-auto border border-border rounded-2xl bg-white shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-[#FAF6F2]">
                <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Característica
                </th>
                <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-[#B8293D]">
                  Crocá (liofilizado)
                </th>
                <th className="py-4 px-5 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Morango fresco com chocolate
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature}>
                  <td className="py-4 px-5 font-semibold text-foreground">{row.feature}</td>
                  <td className="py-4 px-5 text-foreground font-medium">
                    <span className="inline-flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span>{row.croca}</span>
                    </span>
                  </td>
                  <td className="py-4 px-5 text-muted-foreground">{row.fresh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ─── 7. PERGUNTAS FREQUENTES NA HOME ─── */}
      <section className="bg-[#FAF6F2] border-t border-border py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-10">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.22em] text-[#B8293D] font-semibold mb-2">
              Dúvidas
            </p>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Perguntas frequentes
            </h2>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-3">
            {CROCA_FAQ.map((item, idx) => (
              <AccordionItem
                key={idx}
                value={`home-faq-${idx}`}
                className="border border-border rounded-xl px-5 bg-white"
              >
                <AccordionTrigger className="text-left text-sm md:text-base font-semibold text-foreground hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* Shipping & Guarantee Banner */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="bg-white border border-border rounded-xl p-4 flex flex-col items-center gap-1.5">
              <Truck className="w-5 h-5 text-[#B8293D]" />
              <p className="text-xs font-bold text-foreground">Correios Grátis</p>
              <p className="text-[11px] text-muted-foreground">Para todo o Brasil em qualquer pedido</p>
            </div>
            <div className="bg-white border border-border rounded-xl p-4 flex flex-col items-center gap-1.5">
              <Package className="w-5 h-5 text-[#B8293D]" />
              <p className="text-xs font-bold text-foreground">Despacho em 24h úteis</p>
              <p className="text-[11px] text-muted-foreground">Saindo direto de São Paulo – SP</p>
            </div>
            <div className="bg-white border border-border rounded-xl p-4 flex flex-col items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-[#B8293D]" />
              <p className="text-xs font-bold text-foreground">Garantia legal CDC</p>
              <p className="text-[11px] text-muted-foreground">Arrependimento em 7 dias corridos</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
