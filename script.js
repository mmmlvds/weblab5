const countButton = document.querySelector('#count-button');
const clickCount = document.querySelector('#click-count');
let count = 0;

countButton.addEventListener('click', () => {
  count += 1;
  clickCount.textContent = count;
});

const filter = document.querySelector('#filter');
const fruitItems = document.querySelectorAll('#fruit-list li');
const noFruits = document.querySelector('#no-fruits');

filter.addEventListener('input', () => {
  const query = filter.value.trim().toLowerCase();
  let hasMatch = false;

  fruitItems.forEach((item) => {
    const matches = item.textContent.toLowerCase().includes(query);
    item.hidden = !matches;
    hasMatch = hasMatch || matches;
  });

  noFruits.hidden = hasMatch;
});

function createProductCard(name, price, imageUrl) {
  const card = document.createElement('div');
  card.className = 'product-card';

  const image = document.createElement('img');
  image.src = imageUrl;
  image.alt = name;
  image.width = 491;
  image.height = 303;

  const title = document.createElement('h3');
  title.textContent = name;

  const priceLabel = document.createElement('p');
  const currency = new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  });
  priceLabel.textContent = currency.format(price);

  const buyButton = document.createElement('button');
  buyButton.type = 'button';
  buyButton.textContent = 'Купить';

  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.className = 'purchase-status';

  buyButton.addEventListener('click', () => {
    status.textContent = 'Товар добавлен в корзину.';
    buyButton.disabled = true;
  });

  card.append(image, title, priceLabel, buyButton, status);
  return card;
}

document.querySelector('#products').append(
  createProductCard('Смартфон', 24990, 'phones.png'),
);

const todoForm = document.querySelector('#todo-form');
const taskInput = document.querySelector('#task-input');
const todoList = document.querySelector('#todo-list');

todoForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const task = taskInput.value.trim();

  if (!task) {
    taskInput.value = '';
    taskInput.reportValidity();
    return;
  }

  const item = document.createElement('li');
  const text = document.createElement('span');
  text.textContent = task;

  const deleteButton = document.createElement('button');
  deleteButton.type = 'button';
  deleteButton.className = 'delete-btn';
  deleteButton.textContent = 'Удалить';

  item.append(text, deleteButton);
  todoList.append(item);
  taskInput.value = '';
  taskInput.focus();
});

todoList.addEventListener('click', (event) => {
  const deleteButton = event.target.closest('.delete-btn');

  if (deleteButton) {
    deleteButton.closest('li').remove();
    taskInput.focus();
  }
});
