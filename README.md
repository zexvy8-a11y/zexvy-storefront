# Zexvy
Run: `npm install && npm run dev`. Without the variables in `.env.example`, sample products show.
Netlify: add those two variables in the site's environment settings. Never commit real tokens.

Done: animated split home with stickers, swipe carousel, Lenis, product page, cart, Shopify checkout link.
3D: lazy-loaded home wordmark (Drip lettering into Klassy serif), product viewers, CSS depth on cards, header, buttons, and Drip/Klassy hover tilt.
Logo: split ZEXVY wordmark, bold drip **ZEX** into klassy serif **VY**.
Product photos are shown on white mats with `object-fit: contain` so studio packshots stay intact.
Next: Arabic/RTL, filters, order tracking, info pages, real size guides.

To show a true 3D garment, upload a `.glb` (and optional `.usdz`) on the product in Shopify admin under Media. Until then, every product still gets the photo-card 3D view.
