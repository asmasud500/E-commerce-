// MART-FASHION IMP-03: generic variant-option filters; values come only from in-stock catalog variants.
export type FashionFilterKind = "size" | "colour";
export type FashionVariantFilters = { size?: string; colour?: string };
type VariantLike = { options?: Record<string, unknown>; stock?: unknown; price?: unknown; salePrice?: unknown };
type ProductLike = { variants?: unknown };

const clean = (value: unknown) => String(value ?? "").trim();
const normalized = (value: unknown) => clean(value).toLocaleLowerCase();

function isKind(key: string, kind: FashionFilterKind) {
  const name = normalized(key);
  return kind === "size" ? name.includes("size") : name.includes("color") || name.includes("colour");
}

function availableVariants(product: ProductLike): VariantLike[] {
  return Array.isArray(product.variants)
    ? (product.variants as VariantLike[]).filter((variant) => Number(variant?.stock) > 0 && variant?.options && typeof variant.options === "object")
    : [];
}

export function getFashionFilterOptions(products: ProductLike[]) {
  const sizes = new Set<string>();
  const colours = new Set<string>();
  for (const product of products) {
    for (const variant of availableVariants(product)) {
      for (const [key, rawValue] of Object.entries(variant.options || {})) {
        const value = clean(rawValue);
        if (!value) continue;
        if (isKind(key, "size")) sizes.add(value);
        if (isKind(key, "colour")) colours.add(value);
      }
    }
  }
  const sort = (values: Set<string>) => [...values].sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
  return { sizes: sort(sizes), colours: sort(colours) };
}

function matchesOneVariant(variant: VariantLike, size: string, colour: string) {
  let sizeMatches = !size;
  let colourMatches = !colour;
  for (const [key, rawValue] of Object.entries(variant.options || {})) {
    const value = normalized(rawValue);
    if (size && isKind(key, "size") && value === size) sizeMatches = true;
    if (colour && isKind(key, "colour") && value === colour) colourMatches = true;
  }
  return sizeMatches && colourMatches;
}

function matchingVariants(product: ProductLike, filters: FashionVariantFilters = {}) {
  const size = normalized(filters.size);
  const colour = normalized(filters.colour);
  return availableVariants(product).filter((variant) => matchesOneVariant(variant, size, colour));
}

export function matchesFashionVariantFilters(product: ProductLike, filters: FashionVariantFilters = {}) {
  if (!normalized(filters.size) && !normalized(filters.colour)) return true;
  return matchingVariants(product, filters).length > 0;
}

export function getFashionVariantPrice(product: ProductLike, filters: FashionVariantFilters = {}): number | null {
  const prices = matchingVariants(product, filters).map((variant) => {
    const price = Number(variant.price);
    const salePrice = variant.salePrice == null || variant.salePrice === "" ? null : Number(variant.salePrice);
    if (!Number.isFinite(price) || price < 0) return null;
    return salePrice != null && Number.isFinite(salePrice) && salePrice >= 0 && salePrice < price ? salePrice : price;
  }).filter((price): price is number => price != null);
  return prices.length ? Math.min(...prices) : null;
}
