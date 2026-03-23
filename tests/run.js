const { runTests } = require('./framework');
const mathTests = require('./math.test');
const stringTests = require('./string.test');

console.log('Running all tests...\n');

const results = runTests([...mathTests, ...stringTests]);

const passed = results.filter(r => r.passed).length;
const failed = results.filter(r => !r.passed).length;

console.log(`\nResults: ${passed} passed, ${failed} failed, ${results.length} total`);

if (failed > 0) {
  process.exit(1);
}
