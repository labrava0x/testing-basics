import { describe, expect, test } from '@jest/globals';
import { caesarCipher } from './caesarCipher';

describe('caesarCipher', () => {
  test('wraps from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  test('preserves character case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });

  test('leaves punctuation, spaces, and non-alphabetical characters unchanged', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });

  test('handles negative shifts and shifts larger than 26', () => {
    expect(caesarCipher('abc', -3)).toBe('xyz');
    expect(caesarCipher('abc', 29)).toBe('def');
  });
});
