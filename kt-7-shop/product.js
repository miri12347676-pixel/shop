const productElement = document.getElementById('product');
const message = document.getElementById('message');
const id = new URLSearchParams(window.location.search).get('id');

async function loadProduct() {
  if (!id || !/^\d+$/.test(id)) {
    message.textContent = 'Товар не найден.';
    return;
  }

  try {
    const response = await fetch('https://dummyjson.com/products/' + id);
    if (!response.ok) throw new Error('Товар не найден');
    const product = await response.json();
    message.textContent = '';

    const details = document.createElement('div');
    details.className = 'product-details';
    const image = document.createElement('img');
    image.src = product.thumbnail;
    image.alt = product.title;
    const info = document.createElement('div');
    const title = document.createElement('h1');
    title.textContent = product.title;
    const description = document.createElement('p');
    description.textContent = product.description;
    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = formatPrice(product.price);
    const button = document.createElement('button');
    button.textContent = 'В корзину';
    button.addEventListener('click', () => addToCart(product));
    info.append(title, description, price, button);
    details.append(image, info);
    productElement.append(details);
  } catch (error) {
    message.textContent = 'Не удалось загрузить товар. Проверьте адрес страницы и подключение к интернету.';
  }
}

loadProduct();
