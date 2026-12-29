const CARD = `id handle title productType vendor availableForSale featuredImage{url altText} priceRange{minVariantPrice{amount currencyCode} maxVariantPrice{amount currencyCode}} options{name values} variants(first:40){nodes{availableForSale selectedOptions{name value} title}}`;

const sampleShot = side => ({url: side === 'klassy' ? '/samples/klassy-front.jpg' : '/samples/drip-front.jpg', altText: `Sample ${side} piece`});

const sample = side => ['Hoodie', 'Tee', 'Jacket'].map((n, i) => ({
  id: side + i,
  handle: `sample-${side}-${i}`,
  title: `${side} ${n} (sample)`,
  productType: n === 'Tee' ? 'T-Shirt' : n,
  vendor: 'Zexvy',
  availableForSale: true,
  featuredImage: sampleShot(side),
  priceRange: {minVariantPrice: {amount: [249, 129, 329][i], currencyCode: 'SAR'}, maxVariantPrice: {amount: [249, 129, 329][i], currencyCode: 'SAR'}},
  options: [{name: 'Size', values: ['S', 'M', 'L', 'XL']}],
  variants: {nodes: ['S', 'M', 'L', 'XL'].map(t => ({availableForSale: t !== 'XL', selectedOptions: [{name: 'Size', value: t}], title: t}))}
}));

const sampleBrands = [
  {handle: 'drip', title: 'Drip', image: {url: '/samples/drip-front.jpg', altText: 'Drip'}},
  {handle: 'klassy', title: 'Klassy', image: {url: '/samples/klassy-front.jpg', altText: 'Klassy'}}
];

export const connected = () => !!(process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_STOREFRONT_TOKEN);

async function storefront(query, variables, cache = {next: {revalidate: 60}}) {
  const res = await fetch(`https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2026-10/graphql.json`, {
    method: 'POST',
    headers: {'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': process.env.SHOPIFY_STOREFRONT_TOKEN},
    body: JSON.stringify({query, variables}),
    ...cache
  });
  if (!res.ok) throw new Error(`Shopify ${res.status}`);
  const {data, errors} = await res.json();
  if (errors) throw new Error(errors[0].message);
  return data;
}

export async function gql(query, variables) {
  return storefront(query, variables, {cache: 'no-store'});
}

export async function getProducts(side) {
  const collection = await getCollection(side);
  return collection?.products ?? [];
}

export async function getCollection(handle) {
  if (!connected()) {
    if (!['drip', 'klassy'].includes(handle)) return null;
    return {handle, title: handle === 'drip' ? 'Drip' : 'Klassy', image: sampleShot(handle), products: sample(handle)};
  }
  const data = await storefront(
    `query($h:String!){collection(handle:$h){handle title description image{url altText} products(first:250){nodes{${CARD}}}}}`,
    {h: handle}
  );
  if (!data.collection) return null;
  return {...data.collection, products: data.collection.products?.nodes ?? []};
}

export async function getBrandCollections() {
  if (!connected()) return sampleBrands;
  const data = await storefront(`query{collections(first:50){nodes{handle title image{url altText}}}}`);
  return (data.collections?.nodes ?? []).filter(c => c.image?.url && !['drip', 'klassy'].includes(c.handle));
}

export async function getNewestProducts(first = 12) {
  if (!connected()) return [...sample('drip'), ...sample('klassy')].slice(0, first);
  const data = await storefront(
    `query($n:Int!){products(first:$n, sortKey:CREATED_AT, reverse:true){nodes{${CARD}}}}`,
    {n: first}
  );
  return data.products?.nodes ?? [];
}

export async function getTrendingProducts(first = 12) {
  if (!connected()) return [...sample('klassy'), ...sample('drip')].slice(0, first);
  try {
    const data = await storefront(
      `query($n:Int!){products(first:$n, sortKey:BEST_SELLING){nodes{${CARD}}}}`,
      {n: first}
    );
    const nodes = data.products?.nodes ?? [];
    if (nodes.length) return nodes;
  } catch {}
  return getNewestProducts(first);
}

export async function searchProducts(query, first = 24) {
  const q = String(query || '').trim();
  if (!q) return [];
  if (!connected()) {
    const all = [...sample('drip'), ...sample('klassy')];
    return all.filter(p => `${p.title} ${p.productType} ${p.vendor}`.toLowerCase().includes(q.toLowerCase()));
  }
  const data = await storefront(
    `query($q:String!,$n:Int!){search(query:$q, first:$n, types:PRODUCT){nodes{... on Product{${CARD}}}}}`,
    {q, n: first}
  );
  return (data.search?.nodes ?? []).filter(p => p?.handle);
}

const PRODUCT_QUERY = `query($h:String!){product(handle:$h){id handle title description productType vendor featuredImage{url altText} images(first:8){nodes{url altText}} media(first:20){nodes{mediaContentType alt ... on Model3d { sources { url format mimeType filesize } previewImage { url altText } }}} options{name values} variants(first:100){nodes{id title availableForSale selectedOptions{name value} price{amount currencyCode}}} collections(first:12){nodes{handle title}} priceRange{minVariantPrice{amount currencyCode}}}}`;

function sampleProduct(handle) {
  if (!handle.startsWith('sample-')) return null;
  const klassy = handle.includes('klassy');
  return {
    id: handle,
    handle,
    title: 'Sample product',
    description: 'Placeholder until Shopify is connected.',
    productType: handle.includes('1') ? 'T-Shirt' : 'Hoodie',
    vendor: 'Zexvy',
    featuredImage: sampleShot(klassy ? 'klassy' : 'drip'),
    images: {nodes: klassy
      ? [{url: '/samples/klassy-front.jpg', altText: 'Sample Klassy front'}, {url: '/samples/klassy-back.jpg', altText: 'Sample Klassy back'}]
      : [{url: '/samples/drip-front.jpg', altText: 'Sample Drip front'}, {url: '/samples/drip-back.jpg', altText: 'Sample Drip back'}]},
    media: {nodes: []},
    options: [{name: 'Size', values: ['S', 'M', 'L', 'XL']}],
    variants: {nodes: ['S', 'M', 'L', 'XL'].map(t => ({id: t, title: t, availableForSale: t !== 'XL', selectedOptions: [{name: 'Size', value: t}], quantityAvailable: null, price: {amount: 199, currencyCode: 'SAR'}}))},
    collections: {nodes: [{handle: klassy ? 'klassy' : 'drip', title: klassy ? 'Klassy' : 'Drip'}]},
    priceRange: {minVariantPrice: {amount: 199, currencyCode: 'SAR'}}
  };
}

export async function getProduct(handle) {
  if (!connected()) return sampleProduct(handle);
  const d = await gql(PRODUCT_QUERY, {h: handle});
  return d.product;
}

export async function getRelatedProducts(product, first = 8) {
  if (!product) return [];
  const collections = product.collections?.nodes ?? [];
  const brand = collections.find(c => !['drip', 'klassy'].includes(c.handle)) || collections[0];
  if (!brand) return [];
  if (!connected()) {
    return sample(brand.handle === 'klassy' ? 'klassy' : 'drip').filter(p => p.handle !== product.handle).slice(0, first);
  }
  const collection = await getCollection(brand.handle);
  return (collection?.products ?? []).filter(p => p.handle !== product.handle).slice(0, first);
}
