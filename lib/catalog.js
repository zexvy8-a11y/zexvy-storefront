const BOTTOM = /pant|jean|short|jogger|trouser|bottom|skirt|sweatpant|cargo/i;

export function isBottom(product) {
  return BOTTOM.test(`${product?.productType || ''} ${product?.title || ''}`);
}

export function sizeValues(product) {
  const size = (product?.options || []).find(o => /size|مقاس/i.test(o.name));
  if (size?.values?.length) return size.values;
  const fromVariants = (product?.variants?.nodes || [])
    .flatMap(v => (v.selectedOptions || []).filter(o => /size/i.test(o.name)).map(o => o.value));
  if (fromVariants.length) return [...new Set(fromVariants)];
  return (product?.variants?.nodes || []).map(v => v.title).filter(Boolean);
}

export function productSizes(product) {
  return sizeValues(product);
}

export function uniqueSorted(values) {
  return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, undefined, {numeric: true}));
}

export function matchesFilters(product, filters, otherLabel = 'Other') {
  const type = product.productType?.trim() || otherLabel;
  if (filters.type && type !== filters.type) return false;
  if (filters.size && !productSizes(product).includes(filters.size)) return false;
  const amount = Number(product.priceRange?.minVariantPrice?.amount || 0);
  if (filters.min !== '' && filters.min != null && amount < Number(filters.min)) return false;
  if (filters.max !== '' && filters.max != null && amount > Number(filters.max)) return false;
  return true;
}

export const SIZE_CHART = {
  tops: [
    {size: 'S', chest: '96–101', length: '68–70'},
    {size: 'M', chest: '101–106', length: '70–72'},
    {size: 'L', chest: '106–111', length: '72–74'},
    {size: 'XL', chest: '111–116', length: '74–76'}
  ],
  bottoms: [
    {size: 'S', waist: '76–81', hip: '94–99', length: '100–102'},
    {size: 'M', waist: '81–86', hip: '99–104', length: '102–104'},
    {size: 'L', waist: '86–91', hip: '104–109', length: '104–106'},
    {size: 'XL', waist: '91–96', hip: '109–114', length: '106–108'}
  ]
};
