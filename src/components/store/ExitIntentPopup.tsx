import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from '@/lib/router';
import { X, ShoppingBag, Truck } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { formatPrice } from '@/lib/shopify';

const CART_SESSION_KEY = 'croca_exit_cart_shown';

export function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  const items = useCartStore((s) => s.items);
  const getTotalPrice = useCartStore((s) => s.getTotalPrice);
  const getTotalItems = useCartStore((s) => s.getTotalItems);

  const hasCartItems = items.length > 0;

  const show = useCallback(() => {
    if (!hasCartItems) return;
    if (sessionStorage.getItem(CART_SESSION_KEY)) return;
    setIsVisible(true);
    sessionStorage.setItem(CART_SESSION_KEY, '1');
  }, [hasCartItems]);

  useEffect(() => {
    if (!hasCartItems) return;
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 5) show();
    };
    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [show, hasCartItems]);

  if (!isVisible || !hasCartItems) return null;

  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-4 bg-black/55"
      onClick={() => setIsVisible(false)}
    >
      <div
        className="bg-white w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl p-6 space-y-4 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          className="absolute top-3 right-3 p-1.5 rounded-full hover:bg-muted transition-colors"
          aria-label="Fechar"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>

        <div className="flex items-center gap-3">
          <div className="bg-[#1C1412] rounded-xl p-2.5 shrink-0">
            <ShoppingBag className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground">Sua sacola Crocá está pronta</h2>
            <p className="text-xs text-muted-foreground">
              {totalItems} {totalItems === 1 ? 'item' : 'itens'} · {formatPrice(totalPrice.toFixed(2))}
            </p>
          </div>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-2.5 text-xs text-emerald-800">
          <Truck className="w-4 h-4 shrink-0 text-emerald-700" />
          <span>
            Seu pedido já conta com <strong>Correios Grátis para todo o Brasil</strong> e envio em até 24h úteis de São Paulo – SP.
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsVisible(false);
            navigate('/checkout');
          }}
          className="w-full bg-[#1C1412] hover:bg-[#332420] text-white font-semibold py-3.5 rounded-full text-sm transition-colors cursor-pointer"
        >
          Finalizar pedido agora →
        </button>
      </div>
    </div>
  );
}
