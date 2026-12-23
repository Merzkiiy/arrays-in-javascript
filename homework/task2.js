// Завдання 2. Копіювання з перетворенням елементів
const numbers = [1, 2, 3, 4, 5];
const mappedNumbers = numbers.map((value, index) => value * index);

console.log('=== Завдання 2. Метод map ===');
console.log('Початковий масив:', numbers);
console.log('Новий масив:', mappedNumbers);
