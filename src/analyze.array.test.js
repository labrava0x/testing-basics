import { describe, expect, test } from '@jest/globals';
import { analyzeArray } from './analyze.array';

describe('analyzeArray', () => {
  test('analyzes an array of positive numbers', () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test('handles negative numbers and single-element arrays', () => {
    expect(analyzeArray([-5, 0, 5])).toEqual({
      average: 0,
      min: -5,
      max: 5,
      length: 3,
    });

    expect(analyzeArray([42])).toEqual({
      average: 42,
      min: 42,
      max: 42,
      length: 1,
    });
  });

  test('handles an empty array cleanly', () => {
    expect(analyzeArray([])).toEqual({
      average: null,
      min: null,
      max: null,
      length: 0,
    });
  });
});
