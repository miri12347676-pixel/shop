const productsElement = document.getElementById('products');
const message = document.getElementById('message');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

async function loadProducts(query = '') {
  message.textContent = 'Загрузка товаров...';
  productsElement.replaceChildren();

  try {
    const url = query
      ? 'https://dummyjson.com/products/search?q=' + encodeURIComponent(query) + '&limit=0'
      : 'https://dummyjson.com/products?limit=0';
    const response = await fetch(url);
    if (!response.ok) throw new Error('Ошибка загрузки');
    const data = await response.json();

    message.textContent = data.products.length ? '' : 'Товары не найдены.';
    data.products.forEach(product => {
      const card = document.createElement('article');
      card.className = 'card';

      const link = document.createElement('a');
      link.href = 'product.html?id=' + product.id;
      const image = document.createElement('img');
      image.src = product.thumbnail;
      image.alt = product.title;
      const title = document.createElement('h2');
      title.textContent = product.title;
      link.append(image, title);

      const price = document.createElement('p');
      price.className = 'price';
      price.textContent = formatPrice(product.price);
      const button = document.createElement('button');
      button.textContent = 'В корзину';
      button.addEventListener('click', () => addToCart(product));

      card.append(link, price, button);
      productsElement.append(card);
    });
  } catch (error) {
    message.textContent = 'Не удалось загрузить товары. Проверьте подключение к интернету и попробуйте ещё раз.';
  }
}

searchForm.addEventListener('submit', event => {
  event.preventDefault();
  loadProducts(searchInput.value.trim());
});

loadProducts();
