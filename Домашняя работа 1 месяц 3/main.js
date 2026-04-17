const paragraph = document.getElementById('target-p');

paragraph.textContent = 'Привет';
paragraph.style.color = 'blue';
paragraph.style.fontSize = '20px';

const list = document.getElementById('target-list');
const newItem = document.createElement('li');

newItem.textContent = 'Новый элемент';
list.appendChild(newItem);
