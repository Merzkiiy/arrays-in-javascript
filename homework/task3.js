// Завдання 3. Сума елементів масиву
const numbers = [10, 20, 30, 40, 50];
const sum = numbers.reduce((total, value) => total + value, 0);

console.log('=== Завдання 3. Метод reduce ===');
console.log('Сума елементів:', sum);
