const { assertEqual, assertThrows } = require('./framework');
const { sum, subtract, multiply, divide } = require('../src/math');

const mathTests = [
  {
    name: 'sum: adds two positive numbers',
    fn: () => assertEqual(sum(2, 3), 5),
  },
  {
    name: 'sum: adds negative numbers',
    fn: () => assertEqual(sum(-1, -2), -3),
  },
  {
    name: 'sum: adds zero',
    fn: () => assertEqual(sum(5, 0), 5),
  },
  {
    name: 'subtract: subtracts two numbers',
    fn: () => assertEqual(subtract(10, 4), 6),
  },
  {
    name: 'subtract: returns negative result',
    fn: () => assertEqual(subtract(3, 7), -4),
  },
  {
    name: 'multiply: multiplies two numbers',
    fn: () => assertEqual(multiply(3, 5), 15),
  },
  {
    name: 'multiply: multiplies by zero',
    fn: () => assertEqual(multiply(5, 0), 0),
  },
  {
    name: 'divide: divides two numbers',
    fn: () => assertEqual(divide(15, 3), 5),
  },
  {
    name: 'divide: throws on division by zero',
    fn: () => assertThrows(() => divide(10, 0)),
  },
];

module.exports = mathTests;
