// Общие функции для всех страниц магазина.
function getCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) || [];
  } catch (error) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('.cart-count').forEach(element => element.textContent = count);
}

function addToCart(product) {
  const cart = getCart();
  const item = cart.find(item => item.id === product.id);

  if (item) {
    item.quantity++;
  } else {
    cart.push({ id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, quantity: 1 });
  }

  saveCart(cart);
}

function formatPrice(price) {
  return '$' + price.toFixed(2);
}

updateCartCount();
