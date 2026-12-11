import catalogData from "@/data/catalog.json";

export interface ShopifyProduct {
  node: {
    id: string;
    title: string;
    description: string;
    handle: string;
    tags?: string[];
    productType?: string;
    priceRange: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    compareAtPriceRange?: {
      minVariantPrice: {
        amount: string;
        currencyCode: string;
      };
    };
    images: {
      edges: Array<{
        node: {
          url: string;
          altText: string | null;
        };
      }>;
    };
    variants: {
      edges: Array<{
        node: {
          id: string;
          title: string;
          price: {
            amount: string;
            currencyCode: string;
          };
          compareAtPrice?: {
            amount: string;
            currencyCode: string;
          } | null;
          availableForSale: boolean;
          selectedOptions: Array<{
            name: string;
            value: string;
          }>;
          image?: {
            url: string;
            altText: string | null;
          } | null;
        };
      }>;
    };
    options: Array<{
      name: string;
      values: string[];
    }>;
  };
}

const LOCAL_CATALOG = catalogData as ShopifyProduct[];

function normalize(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function matchClause(node: ShopifyProduct["node"], clause: string): boolean {
  const m = clause.match(/^(tag|product_type|title):"?([^"]+)"?$/i);
  if (!m) {
    const q = normalize(clause);
    return (
      normalize(node.title).includes(q) ||
      normalize(node.description).includes(q) ||
      normalize(node.productType || "").includes(q) ||
      (node.tags || []).some((t) => normalize(t).includes(q))
    );
  }
  const [, field, rawValue] = m;
  const value = normalize(rawValue.trim());
  if (field.toLowerCase() === "tag") {
    return (node.tags || []).some((t) => normalize(t) === value || normalize(t).includes(value));
  }
  if (field.toLowerCase() === "product_type") {
    return normalize(node.productType || "").includes(value);
  }
  if (field.toLowerCase() === "title") {
    return normalize(node.title).includes(value);
  }
  return true;
}

function matchesQuery(node: ShopifyProduct["node"], query?: string): boolean {
  if (!query) return true;
  const orParts = query.split(/\s+OR\s+/i);
  return orParts.some((orPart) => {
    const andParts = orPart
      .split(/\s+AND\s+/i)
      .map((s) => s.trim())
      .filter(Boolean);
    return andParts.every((c) => matchClause(node, c));
  });
}

export async function fetchProducts(first: number = 50, query?: string): Promise<ShopifyProduct[]> {
  const filtered = LOCAL_CATALOG.filter((p) => matchesQuery(p.node, query));
  return filtered.slice(0, first);
}

export async function fetchCollectionProducts(
  handle: string,
  first: number = 100,
): Promise<ShopifyProduct[]> {
  const needle = normalize(handle.replace(/-/g, " "));
  if (!needle || needle === "all" || needle === "todos") {
    return LOCAL_CATALOG.slice(0, first);
  }
  const filtered = LOCAL_CATALOG.filter((p) => {
    const tags = (p.node.tags || []).map(normalize);
    const type = normalize(p.node.productType || "");
    return tags.some((t) => t.includes(needle)) || type.includes(needle);
  });
  return (filtered.length > 0 ? filtered : LOCAL_CATALOG).slice(0, first);
}

export async function fetchProductByHandle(
  handle: string,
): Promise<ShopifyProduct["node"] | null> {
  const found = LOCAL_CATALOG.find((p) => p.node.handle === handle);
  return found ? found.node : null;
}

export async function createStorefrontCheckout(
  _items: Array<{ variantId: string; quantity: number }>,
): Promise<string> {
  return "/checkout";
}

export function formatPrice(amount: string, currencyCode: string = "BRL"): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: currencyCode,
  }).format(parseFloat(amount));
}

export function calculateDiscount(originalPrice: string, currentPrice: string): number {
  const original = parseFloat(originalPrice);
  const current = parseFloat(currentPrice);
  if (original <= current) return 0;
  return Math.round(((original - current) / original) * 100);
}

export function calculateInstallments(price: string, installments: number = 5): string {
  const value = parseFloat(price) / installments;
  return formatPrice(value.toString());
}
