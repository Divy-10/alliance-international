import { getCatalog, getCatalogSync } from './apiClient.js';

const MIN_FEATURED_COUNT = 3;

/**
 * Picks featured products, topping up from active products (preferring distinct
 * categories) so the homepage 3-column showcase always has at least 3 cards when
 * enough active products exist.
 */
function pickFeatured(products, limit, minCount = MIN_FEATURED_COUNT) {
  const featured = products.filter((p) => p.featured);
  if (featured.length < minCount && products.length > featured.length) {
    const usedIds = new Set(featured.map((p) => p.id));
    const usedCats = new Set(featured.map((p) => p.categoryId));

    // Prefer products from categories not yet represented
    for (const p of products) {
      if (featured.length >= minCount) break;
      if (!usedIds.has(p.id) && !usedCats.has(p.categoryId)) {
        featured.push(p);
        usedIds.add(p.id);
        usedCats.add(p.categoryId);
      }
    }
    // Fill any remaining slots with active products if still below minCount
    for (const p of products) {
      if (featured.length >= minCount) break;
      if (!usedIds.has(p.id)) {
        featured.push(p);
        usedIds.add(p.id);
      }
    }
  }
  return typeof limit === 'number' ? featured.slice(0, limit) : featured;
}

/** Synchronous accessors for instant Frame 1 rendering */
export function getCachedProducts() {
  const { products } = getCatalogSync();
  return products;
}

export function getCachedProductsByCategory(categorySlug) {
  const { products } = getCatalogSync();
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getCachedFeaturedProducts(limit) {
  const { products } = getCatalogSync();
  return pickFeatured(products, limit);
}

export function getCachedProductBySlug(productSlug, categorySlug) {
  const { products } = getCatalogSync();
  return (
    products.find((p) => p.slug === productSlug && (!categorySlug || p.categorySlug === categorySlug)) || null
  );
}

export function getCachedRelatedProducts(product, limit = 3) {
  const { products } = getCatalogSync();
  return products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, limit);
}

/** All active products (in active categories), sorted by display_order. */
export async function getProducts() {
  const { products } = await getCatalog();
  return products;
}

/** Active products in one category. */
export async function getProductsByCategory(categorySlug) {
  const { products } = await getCatalog();
  return products.filter((p) => p.categorySlug === categorySlug);
}

/**
 * One product by slug. Pass categorySlug when known, since slugs are
 * only guaranteed unique inside a category.
 */
export async function getProductBySlug(productSlug, categorySlug) {
  const { products } = await getCatalog();
  return (
    products.find((p) => p.slug === productSlug && (!categorySlug || p.categorySlug === categorySlug)) || null
  );
}

/** Products marked featured = Yes / TRUE (topped up to at least 3 active products). */
export async function getFeaturedProducts(limit) {
  const { products } = await getCatalog();
  return pickFeatured(products, limit);
}

/** Other products in the same category (for the details page). */
export async function getRelatedProducts(product, limit = 3) {
  const { products } = await getCatalog();
  return products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, limit);
}
