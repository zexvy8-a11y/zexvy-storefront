const nextConfig = {
  transpilePackages: ['three'],
  images: {remotePatterns: [{protocol: 'https', hostname: 'cdn.shopify.com'}]}
};

export default nextConfig;
