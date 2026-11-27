const { expect, test } = require('@jest/globals');
const sum = require('./sum');

test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
});

test('adds negative numbers (-4 + -6) to equal -10', () => {
  expect(sum(-4, -6)).toBe(-10);
});