import { describe, expect, test } from '@jest/globals';
import { calculator } from './calculator';

describe('calculator', () => {
  test('adds two numbers', () => {
    expect(calculator.add(4, 6)).toBe(10);
    expect(calculator.add(-3, 8)).toBe(5);
  });

  test('subtracts the second number from the first', () => {
    expect(calculator.subtract(10, 4)).toBe(6);
    expect(calculator.subtract(3, 8)).toBe(-5);
  });

  test('divides the first number by the second', () => {
    expect(calculator.divide(20, 4)).toBe(5);
    expect(calculator.divide(5, 2)).toBeCloseTo(2.5);
  });

  test('throws an error when dividing by zero', () => {
    expect(() => calculator.divide(10, 0)).toThrow();
  });

  test('multiplies two numbers', () => {
    expect(calculator.multiply(3, 7)).toBe(21);
    expect(calculator.multiply(-2, 5)).toBe(-10);
  });
});