const KEY = "shopping_cart_products";

export const saveCart = (products) => {
  localStorage.setItem(KEY, JSON.stringify(products));
};

export const getCart = () => {
  const storedCart = localStorage.getItem(KEY);
  return storedCart ? JSON.parse(storedCart) : [];
};

export const addToCart = (id, callback) => {
  const cart = getCart();
  const i = cart.findIndex((p) => +p.id === +id);

  let product;
  if (i === -1) {
    product = { id: id, quantity: 0 };
  } else {
    product = cart[i];
  }

  product.quantity = callback(product.quantity);

  if (product.quantity <= 0 && i > -1) {
    cart.splice(i, 1);
  } else if (product.quantity && i === -1) {
    cart.push(product);
  }

  saveCart(cart);
};
