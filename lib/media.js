export function glbUrl(product){
  for (const media of product?.media?.nodes ?? []) {
    const source = (media.sources ?? []).find(s =>
      s.format === 'glb' ||
      s.mimeType === 'model/gltf-binary' ||
      /\.glb(\?|$)/i.test(s.url ?? '')
    );
    if (source?.url) return source.url;
  }
  return null;
}
