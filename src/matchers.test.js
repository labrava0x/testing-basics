import { describe, expect, test } from '@jest/globals';

describe('Using Matchers guide practice', () => {
  test('toBe vs toEqual vs toStrictEqual and .not', () => {
    expect(2 + 2).toBe(4);
    expect(2 + 2).not.toBe(5);

    const data = { one: 1 };
    data.two = 2;
    expect(data).toEqual({ one: 1, two: 2 });

    expect({ a: 1, b: undefined }).toEqual({ a: 1 });
    expect({ a: 1, b: undefined }).not.toStrictEqual({ a: 1 });
  });

  test('truthiness matchers', () => {
    const n = null;
    expect(n).toBeNull();
    expect(n).toBeDefined();
    expect(n).not.toBeUndefined();
    expect(n).not.toBeTruthy();
    expect(n).toBeFalsy();

    const z = 0;
    expect(z).not.toBeNull();
    expect(z).toBeDefined();
    expect(z).toBeFalsy();
  });

  test('number and floating-point matchers', () => {
    const value = 2 + 2;
    expect(value).toBeGreaterThan(3);
    expect(value).toBeGreaterThanOrEqual(3.5);
    expect(value).toBeLessThan(5);
    expect(value).toBeLessThanOrEqual(4.5);
    expect(value).toBe(4);
    expect(value).toEqual(4);

    expect(0.1 + 0.2).toBeCloseTo(0.3);
  });

  test('strings and arrays/iterables', () => {
    expect('team').not.toMatch(/I/);
    expect('Christoph').toMatch(/stop/);

    const shoppingList = ['diapers', 'kleenex', 'trash bags', 'paper towels', 'milk'];
    expect(shoppingList).toContain('milk');
    expect(new Set(shoppingList)).toContain('milk');
  });

  test('throwing exceptions with toThrow', () => {
    function compileAndroidCode() {
      throw new Error('you are using the wrong JDK!');
    }

    expect(() => compileAndroidCode()).toThrow();
    expect(() => compileAndroidCode()).toThrow(Error);
    expect(() => compileAndroidCode()).toThrow('you are using the wrong JDK');
    expect(() => compileAndroidCode()).toThrow(/JDK/);
    expect(() => compileAndroidCode()).toThrow(/^you are using the wrong JDK!$/);
  });
});