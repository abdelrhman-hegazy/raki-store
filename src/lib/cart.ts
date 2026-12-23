export type CartLine = { variantId: string; name: string; sizeMl: number; price: number; qty: number };
const KEY = "raki-cart";
export function readCart(): CartLine[] {
  try { return JSON.parse(localStorage.getItem(KEY) ?? "[]"); } catch { return []; }
}
export function writeCart(lines: CartLine[]) {
  try { localStorage.setItem(KEY, JSON.stringify(lines)); window.dispatchEvent(new Event("cart:update")); } catch {}
}
export function addLine(line: CartLine) {
  const cart = readCart();
  const found = cart.find((l) => l.variantId === line.variantId);
  if (found) found.qty = Math.min(10, found.qty + line.qty); else cart.push(line);
  writeCart(cart);
}
