'use server';
import {cookies} from 'next/headers';
import {gql, connected} from '../lib/shopify';

const CART = 'id checkoutUrl cost{subtotalAmount{amount currencyCode}} lines(first:100){nodes{id quantity merchandise{... on ProductVariant{title product{title}}}}}';

export async function getCart() {
  const id = (await cookies()).get('cart')?.value;
  if (!id || !connected()) return null;
  return (await gql(`query($id:ID!){cart(id:$id){${CART}}}`, {id})).cart;
}

export async function addLine(variantId, quantity = 1) {
  if (!connected()) return {error: 'Checkout works once Shopify is connected.'};
  const lines = [{merchandiseId: variantId, quantity: Math.max(1, Number(quantity) || 1)}], old = await getCart();
  const d = old
    ? (await gql(`mutation($id:ID!,$lines:[CartLineInput!]!){r:cartLinesAdd(cartId:$id,lines:$lines){cart{${CART}} userErrors{message}}}`, {id: old.id, lines})).r
    : (await gql(`mutation($lines:[CartLineInput!]!){r:cartCreate(input:{lines:$lines}){cart{${CART}} userErrors{message}}}`, {lines})).r;
  if (d.userErrors.length) return {error: d.userErrors[0].message};
  (await cookies()).set('cart', d.cart.id, {httpOnly: true, secure: true, sameSite: 'lax', maxAge: 60 * 60 * 24 * 10});
  return {cart: d.cart};
}

export async function updateLine(lineId, quantity) {
  const old = await getCart();
  if (!old) return null;
  const qty = Math.max(0, Number(quantity) || 0);
  if (!qty) return removeLine(lineId);
  return (await gql(`mutation($id:ID!,$lines:[CartLineUpdateInput!]!){r:cartLinesUpdate(cartId:$id,lines:$lines){cart{${CART}}}}`, {
    id: old.id,
    lines: [{id: lineId, quantity: qty}]
  })).r.cart;
}

export async function removeLine(lineId) {
  const old = await getCart();
  if (!old) return null;
  return (await gql(`mutation($id:ID!,$l:[ID!]!){r:cartLinesRemove(cartId:$id,lineIds:$l){cart{${CART}}}}`, {id: old.id, l: [lineId]})).r.cart;
}
