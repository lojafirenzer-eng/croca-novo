// Clean client-side analytics hook (no external hardcoded contingency pixels)

export function trackTikTokAddToCart(
  productId: string,
  productName: string,
  price: number,
  quantity = 1,
) {
  if (typeof window !== 'undefined' && (window as any).crocaAnalytics) {
    (window as any).crocaAnalytics('add_to_cart', { productId, productName, price, quantity });
  }
}

export function trackTikTokInitiateCheckout(
  value: number,
  _numItems: number,
  contents: Array<{ content_id: string; content_name: string; quantity: number; price: number }>,
) {
  if (typeof window !== 'undefined' && (window as any).crocaAnalytics) {
    (window as any).crocaAnalytics('initiate_checkout', { value, contents });
  }
}

export function trackTikTokAddPaymentInfo(
  value: number,
  paymentMethod: string,
  contents: Array<{ content_id: string; content_name: string; quantity: number; price: number }>,
) {
  if (typeof window !== 'undefined' && (window as any).crocaAnalytics) {
    (window as any).crocaAnalytics('add_payment_info', { value, paymentMethod, contents });
  }
}

export function trackTikTokCompletePayment(
  orderId: string,
  value: number,
  items: Array<{ title: string; quantity: number; price: string }>,
  email?: string,
) {
  if (typeof window !== 'undefined' && (window as any).crocaAnalytics) {
    (window as any).crocaAnalytics('complete_payment', { orderId, value, items, email });
  }
}

export function trackTikTokPurchase(
  orderId: string,
  value: number,
  items: Array<{ title: string; quantity: number; price: string }>,
  email?: string,
) {
  if (typeof window !== 'undefined' && (window as any).crocaAnalytics) {
    (window as any).crocaAnalytics('purchase', { orderId, value, items, email });
  }
}
