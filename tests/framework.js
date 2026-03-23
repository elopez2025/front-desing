function assert(condition, message) {
  if (!condition) {
    throw new Error(message || 'Assertion failed');
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(
      message || `Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`
    );
  }
}

function assertThrows(fn, message) {
  try {
    fn();
    throw new Error(message || 'Expected function to throw');
  } catch (e) {
    if (e.message === (message || 'Expected function to throw')) {
      throw e;
    }
  }
}

function runTests(tests) {
  const results = [];

  for (const test of tests) {
    try {
      test.fn();
      console.log(`  ✓ ${test.name}`);
      results.push({ name: test.name, passed: true });
    } catch (error) {
      console.log(`  ✗ ${test.name}: ${error.message}`);
      results.push({ name: test.name, passed: false, error: error.message });
    }
  }

  return results;
}

module.exports = { assert, assertEqual, assertThrows, runTests };
