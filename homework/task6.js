// Завдання 6. Копіювання і числове сортування
const numbersList = [1, 10, 14, 2, 4, 5, 43, 34];
const sortedNumbers = [...numbersList].sort((a, b) => a - b);

console.log('=== Завдання 6. Сортування ===');
console.log('Початковий масив:', numbersList);
console.log('Відсортований масив:', sortedNumbers);
