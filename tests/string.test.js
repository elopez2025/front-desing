const { assertEqual, assert } = require('./framework');
const { capitalize, reverse, isPalindrome } = require('../src/strings');

const stringTests = [
  {
    name: 'capitalize: capitalizes first letter',
    fn: () => assertEqual(capitalize('hello'), 'Hello'),
  },
  {
    name: 'capitalize: handles empty string',
    fn: () => assertEqual(capitalize(''), ''),
  },
  {
    name: 'capitalize: handles single character',
    fn: () => assertEqual(capitalize('a'), 'A'),
  },
  {
    name: 'reverse: reverses a string',
    fn: () => assertEqual(reverse('hello'), 'olleh'),
  },
  {
    name: 'reverse: handles empty string',
    fn: () => assertEqual(reverse(''), ''),
  },
  {
    name: 'isPalindrome: detects palindrome',
    fn: () => assert(isPalindrome('racecar')),
  },
  {
    name: 'isPalindrome: detects non-palindrome',
    fn: () => assert(!isPalindrome('hello')),
  },
  {
    name: 'isPalindrome: ignores case',
    fn: () => assert(isPalindrome('Racecar')),
  },
  {
    name: 'isPalindrome: ignores spaces and punctuation',
    fn: () => assert(isPalindrome('A man a plan a canal Panama')),
  },
];

module.exports = stringTests;
