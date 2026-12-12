import { useEffect } from 'react';
import { useCartStore } from '@/stores/cartStore';

/**
 * Keeps the local cart clean of stale items from previous catalog versions
 * (e.g. items whose images are not from the official /images/croca/ catalog).
 */
export function useCartSync() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);

  useEffect(() => {
    for (const item of items) {
      const imgUrl = item.product?.node?.images?.edges?.[0]?.node?.url || '';
      const isValidCrocaAsset =
        imgUrl.startsWith('/images/croca/') ||
        imgUrl.startsWith('/src/assets/images/produto_');
      if (imgUrl && !isValidCrocaAsset) {
        removeItem(item.variantId);
      }
    }
  }, [items, removeItem]);
}
