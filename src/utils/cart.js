export function getCart() {
  const savedCart = localStorage.getItem("my_cart");
  if (savedCart !== null) {
    return JSON.parse(savedCart);
  }
  return [];
}

export function addToCart(product) {
  const currentCart = getCart();
  const newCart = currentCart.concat(product);
  localStorage.setItem("my_cart", JSON.stringify(newCart));
  alert(product.title + " added to cart!");
}

export function removeFromCart(productId) {
  const currentCart = getCart();
  const newCart = currentCart.filter(function (item) {
    return item.id !== productId;
  });
  localStorage.setItem("my_cart", JSON.stringify(newCart));
}
