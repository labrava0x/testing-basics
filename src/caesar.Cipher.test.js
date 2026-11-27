import { describe, expect, test } from '@jest/globals';
import { caesarCipher } from './caesarCipher';

describe('caesarCipher', () => {
  test('shifts lowercase letters and wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  test('preserves character case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });

  test('preserves punctuation, spaces, and numbers', () => {
    expect(caesarCipher('Hello, World! 123', 5)).toBe('Mjqqt, Btwqi! 123');
  });

  test('handles negative shift factors and shifts larger than 26', () => {
    expect(caesarCipher('abc', -3)).toBe('xyz');
    expect(caesarCipher('abc', 29)).toBe('def');
  });

  test('returns an empty string when given an empty string', () => {
    expect(caesarCipher('', 7)).toBe('');
  });
});