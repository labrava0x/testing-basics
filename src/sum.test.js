const { describe, expect, test } = require('@jest/globals');
const sum = require('./sum');

describe('sum module', () => {
  test('adds 1 + 2 to equal 3', () => {
    expect(sum(1, 2)).toBe(3);
  });

  test.each([
    [0, 0, 0],
    [-2, 5, 3],
    [10, 20, 30],
  ])('adds %i + %i to equal %i', (a, b, expected) => {
    expect(sum(a, b)).toBe(expected);
  });
});