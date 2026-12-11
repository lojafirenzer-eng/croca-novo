import { useNavigate } from '@/lib/router';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { ShoppingCart, Minus, Plus, Trash2, Truck } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { formatPrice, calculateInstallments } from '@/lib/shopify';

export function CartDrawer() {
  const navigate = useNavigate();
  const { items, isOpen, setOpen, updateQuantity, removeItem, getTotalPrice, getTotalItems } =
    useCartStore();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  const handleGoToCheckout = () => {
    setOpen(false);
    navigate('/checkout');
  };

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full bg-background">
        <SheetHeader className="flex-shrink-0 border-b border-border pb-4">
          <SheetTitle className="flex items-center gap-2 text-lg font-bold">
            <ShoppingCart className="w-5 h-5" />
            Sua Sacola Crocá ({totalItems})
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            {totalItems === 0
              ? 'Sua sacola está vazia'
              : 'Correios Grátis para todo o Brasil · Mesmo preço no Pix ou em até 5x sem juros'}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col flex-1 pt-4 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center space-y-3">
                <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto opacity-40" />
                <p className="text-sm text-muted-foreground">Nenhum sabor na sacola ainda.</p>
                <Button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    navigate('/produtos');
                  }}
                  className="rounded-full bg-[#1C1412] hover:bg-[#332420] text-white text-xs px-6"
                >
                  Explorar sabores e kits
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 mb-4 flex items-center gap-2 text-xs text-emerald-800">
                <Truck className="w-4 h-4 shrink-0 text-emerald-700" />
                <span>
                  <strong>Correios Grátis</strong> liberado para todo o Brasil neste pedido!
                </span>
              </div>

              <div className="flex-1 overflow-y-auto pr-1 space-y-3">
                {items.map((item) => {
                  const itemPrice = parseFloat(item.price.amount);
                  return (
                    <div
                      key={item.variantId}
                      className="flex gap-3 p-3 bg-[#FAF6F2] rounded-xl border border-border/70"
                    >
                      <div className="w-20 h-20 bg-white rounded-lg overflow-hidden flex-shrink-0 border border-border/50">
                        {item.product.node.images?.edges?.[0]?.node && (
                          <img
                            src={item.product.node.images.edges[0].node.url}
                            alt={item.product.node.title}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm text-foreground line-clamp-2">
                          {item.product.node.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                          {item.selectedOptions.map((opt) => opt.value).join(' · ')}
                        </p>
                        <p className="font-bold text-sm text-foreground mt-1">
                          {formatPrice((itemPrice * item.quantity).toFixed(2))}
                        </p>
                      </div>

                      <div className="flex flex-col items-end justify-between flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => removeItem(item.variantId)}
                          className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                          aria-label="Remover item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="flex items-center gap-1 border border-border rounded-full bg-white px-1 py-0.5">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center hover:opacity-60"
                            aria-label="Diminuir quantidade"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center hover:opacity-60"
                            aria-label="Aumentar quantidade"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex-shrink-0 space-y-3 pt-4 border-t border-border mt-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Frete (Correios Econômico)</span>
                    <span className="font-semibold text-emerald-700">Grátis</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-1">
                    <span className="font-bold text-base">Total</span>
                    <div className="text-right">
                      <span className="text-xl font-extrabold text-foreground">
                        {formatPrice(totalPrice.toFixed(2))}
                      </span>
                      <p className="text-[11px] text-muted-foreground">
                        Pix ou até 5x de {calculateInstallments(totalPrice.toFixed(2), 5)} sem juros
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  type="button"
                  onClick={handleGoToCheckout}
                  className="w-full h-12 rounded-full bg-[#1C1412] hover:bg-[#332420] text-white font-semibold text-sm"
                >
                  Finalizar compra
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
