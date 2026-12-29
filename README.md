# Zexvy
Run: `npm install && npm run dev`. Without the variables in `.env.example`, sample products show.
Netlify: add those two variables in the site's environment settings. Never commit real tokens.

Done: animated split home with stickers, swipe carousel, Lenis, product page, cart, Shopify checkout link.
3D: lazy-loaded home wordmark (Drip lettering into Klassy serif), product viewers, CSS depth on cards, header, buttons, and Drip/Klassy hover tilt.
Logo: split ZEXVY wordmark, bold drip **ZEX** into klassy serif **VY**.
Product photos are shown on white mats with `object-fit: contain` so studio packshots stay intact.
Home keeps the Drip/Klassy split and 3D wordmark, then New in, Trending, and a brand marquee.
Collections support search plus type, size, and price filters. Zero prices pause the price filter.
Arabic/English switches the UI chrome and RTL layout. Product copy stays in English.
WhatsApp: set `NEXT_PUBLIC_WHATSAPP_NUMBER` (hidden when unset).
Size guide is a generic S–XL chart. Cart lines have quantity controls.

To show a true 3D garment, upload a `.glb` (and optional `.usdz`) on the product in Shopify admin under Media. Until then, every product still gets the photo-card 3D view.
