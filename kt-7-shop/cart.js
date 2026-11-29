const cartItems = document.getElementById('cart-items');
const emptyMessage = document.getElementById('empty-message');
const totalElement = document.getElementById('total');

function renderCart() {
  const cart = getCart();
  cartItems.replaceChildren();
  emptyMessage.hidden = cart.length > 0;
  totalElement.textContent = cart.length ? 'Итого: ' + formatPrice(cart.reduce((sum, item) => sum + item.price * item.quantity, 0)) : '';

  cart.forEach(item => {
    const row = document.createElement('article');
    row.className = 'cart-item';
    const image = document.createElement('img');
    image.src = item.thumbnail;
    image.alt = item.title;
    const info = document.createElement('div');
    const title = document.createElement('a');
    title.href = 'product.html?id=' + item.id;
    title.textContent = item.title;
    const price = document.createElement('p');
    price.textContent = formatPrice(item.price) + ' × ' + item.quantity + ' = ' + formatPrice(item.price * item.quantity);
    info.append(title, price);

    const controls = document.createElement('div');
    controls.className = 'controls';
    const minus = document.createElement('button');
    minus.textContent = '−';
    minus.setAttribute('aria-label', 'Уменьшить количество ' + item.title);
    minus.addEventListener('click', () => changeQuantity(item.id, -1));
    const quantity = document.createElement('span');
    quantity.textContent = item.quantity;
    const plus = document.createElement('button');
    plus.textContent = '+';
    plus.setAttribute('aria-label', 'Увеличить количество ' + item.title);
    plus.addEventListener('click', () => changeQuantity(item.id, 1));
    const remove = document.createElement('button');
    remove.className = 'secondary';
    remove.textContent = 'Удалить';
    remove.addEventListener('click', () => {
      saveCart(getCart().filter(product => product.id !== item.id));
      renderCart();
    });
    controls.append(minus, quantity, plus, remove);
    row.append(image, info, controls);
    cartItems.append(row);
  });
}

function changeQuantity(id, change) {
  const cart = getCart();
  const item = cart.find(product => product.id === id);
  if (!item) return;
  item.quantity += change;
  saveCart(cart.filter(product => product.quantity > 0));
  renderCart();
}

renderCart();
