// src/api/cart.js
export function getCart() {
  try {
    const cart = localStorage.getItem("cart");
    if (!cart) return [];
    const parsed = JSON.parse(cart);
    if (!Array.isArray(parsed)) return [];
    // normalize keys for each item to expected shape used by components
    return parsed.map((it) => ({
      masach: it.masach ?? it.MASACH ?? it.id ?? null,
      tensach: it.tensach ?? it.TENSACH ?? it.title ?? it.TENSACH ?? "",
      gia: Number(it.gia ?? it.GIATIEN ?? it.price ?? 0),
      anhsach: it.anhsach ?? it.ANHSACH ?? it.image ?? "",
      soluong: Number(it.soluong ?? it.soluong ?? it.quantity ?? it.SOLUONG ?? 1),
    }));
  } catch (e) {
    console.warn("getCart: failed to parse cart from localStorage", e);
    return [];
  }
}

export function saveCart(cart) {
  try {
    // Ensure we save the normalized shape
    const toSave = (cart || []).map((it) => ({
      masach: it.masach,
      tensach: it.tensach,
      gia: Number(it.gia || 0),
      anhsach: it.anhsach,
      soluong: Number(it.soluong || 0),
    }));
    localStorage.setItem("cart", JSON.stringify(toSave));
    // notify other parts of the app that cart changed
    try {
      if (typeof window !== 'undefined' && window.dispatchEvent) {
        window.dispatchEvent(new CustomEvent('cart-changed', { detail: toSave }));
      }
    } catch (e) {
      // ignore
    }
  } catch (e) {
    console.warn("saveCart: failed to save cart", e);
  }
}

export function addToCart(product) {
  const cart = getCart();
  // normalize incoming product too
  const p = {
    masach: product.masach ?? product.MASACH ?? product.id,
    tensach: product.tensach ?? product.TENSACH ?? product.TEN ?? "",
    gia: Number(product.gia ?? product.GIATIEN ?? product.price ?? 0),
    anhsach: product.anhsach ?? product.ANHSACH ?? product.image ?? "",
    soluong: Number(product.soluong ?? product.SOLUONG ?? product.quantity ?? 1),
  };

  const existing = cart.find((item) => item.masach === p.masach);
  if (existing) {
    existing.soluong = Number(existing.soluong || 0) + Number(p.soluong || 1);
  } else {
    cart.push(p);
  }
  saveCart(cart);
  return cart;
}
