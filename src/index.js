const { sum, subtract, multiply, divide } = require('./math');
const { capitalize, reverse, isPalindrome } = require('./strings');

console.log('=== Test Repository ===');
console.log('');
console.log('Math operations:');
console.log(`  sum(2, 3) = ${sum(2, 3)}`);
console.log(`  subtract(10, 4) = ${subtract(10, 4)}`);
console.log(`  multiply(3, 5) = ${multiply(3, 5)}`);
console.log(`  divide(15, 3) = ${divide(15, 3)}`);
console.log('');
console.log('String operations:');
console.log(`  capitalize("hello") = ${capitalize('hello')}`);
console.log(`  reverse("world") = ${reverse('world')}`);
console.log(`  isPalindrome("racecar") = ${isPalindrome('racecar')}`);
console.log(`  isPalindrome("hello") = ${isPalindrome('hello')}`);
