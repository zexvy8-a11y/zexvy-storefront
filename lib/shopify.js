const sampleShot=side=>({url:side==='klassy'?'/samples/klassy-front.jpg':'/samples/drip-front.jpg',altText:`Sample ${side} piece`});
const sample = side => ['Hoodie','Tee','Jacket'].map((n,i)=>({id:side+i,handle:`sample-${side}-${i}`,title:`${side} ${n} (sample)`,availableForSale:true,featuredImage:sampleShot(side),priceRange:{minVariantPrice:{amount:[249,129,329][i],currencyCode:'SAR'}}}));

export async function getProducts(side){
  const domain=process.env.SHOPIFY_STORE_DOMAIN, token=process.env.SHOPIFY_STOREFRONT_TOKEN;
  if(!domain||!token) return sample(side);
  const res=await fetch(`https://${domain}/api/2026-10/graphql.json`,{
    method:'POST',
    headers:{'Content-Type':'application/json','X-Shopify-Storefront-Access-Token':token},
    body:JSON.stringify({query:`query($h:String!){collection(handle:$h){products(first:48){nodes{id handle title availableForSale featuredImage{url altText} priceRange{minVariantPrice{amount currencyCode}}}}}}`,variables:{h:side}}),
    next:{revalidate:60}
  });
  if(!res.ok) throw new Error(`Shopify ${res.status}`);
  const {data,errors}=await res.json();
  if(errors) throw new Error(errors[0].message);
  return data.collection?.products.nodes ?? [];
}

export const connected=()=>!!(process.env.SHOPIFY_STORE_DOMAIN&&process.env.SHOPIFY_STOREFRONT_TOKEN);

export async function gql(query,variables){
  const res=await fetch(`https://${process.env.SHOPIFY_STORE_DOMAIN}/api/2026-10/graphql.json`,{method:'POST',cache:'no-store',
    headers:{'Content-Type':'application/json','X-Shopify-Storefront-Access-Token':process.env.SHOPIFY_STOREFRONT_TOKEN},
    body:JSON.stringify({query,variables})});
  if(!res.ok) throw new Error(`Shopify ${res.status}`);
  const {data,errors}=await res.json();
  if(errors) throw new Error(errors[0].message);
  return data;
}

const PRODUCT_QUERY = `query($h:String!){product(handle:$h){title description images(first:8){nodes{url altText}} media(first:20){nodes{mediaContentType alt ... on Model3d { sources { url format mimeType filesize } previewImage { url altText } }}} variants(first:100){nodes{id title availableForSale price{amount currencyCode}}}}}`;

export async function getProduct(handle){
  if(!connected()) return handle.startsWith('sample-')?{title:'Sample product',description:'Placeholder until Shopify is connected.',images:{nodes:handle.includes('klassy')
    ?[{url:'/samples/klassy-front.jpg',altText:'Sample Klassy front'},{url:'/samples/klassy-back.jpg',altText:'Sample Klassy back'}]
    :[{url:'/samples/drip-front.jpg',altText:'Sample Drip front'},{url:'/samples/drip-back.jpg',altText:'Sample Drip back'}]},media:{nodes:[]},
    variants:{nodes:['S','M','L','XL'].map(t=>({id:t,title:t,availableForSale:t!=='XL',quantityAvailable:null,price:{amount:199,currencyCode:'SAR'}}))}}:null;
  const d=await gql(PRODUCT_QUERY,{h:handle});
  return d.product;
}
