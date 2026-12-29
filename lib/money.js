export function amountOf(price) {
  return Number(price?.amount ?? price ?? 0);
}

export function isPriced(price) {
  return amountOf(price) > 0;
}

export function formatPrice(price, fallback = 'Price coming soon') {
  if (!isPriced(price)) return fallback;
  const currency = price.currencyCode || 'SAR';
  return `${currency} ${amountOf(price)}`;
}

export function productPrice(product) {
  return product?.priceRange?.minVariantPrice || product?.variants?.nodes?.[0]?.price || {amount: 0, currencyCode: 'SAR'};
}

export function allUnpriced(products) {
  return (products || []).every(p => !isPriced(productPrice(p)));
}
