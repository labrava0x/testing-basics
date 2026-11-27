import { describe, expect, test } from '@jest/globals';
import { caesarCipher } from './caesar.cipher';

describe('caesarCipher', () => {
  test('wraps lowercase letters from z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });

  test('preserves original letter case', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });

  test('leaves punctuation, spaces, and non-alphabetical characters unchanged', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
    expect(caesarCipher('123 - @#!', 5)).toBe('123 - @#!');
  });

  test('handles negative and large shift values', () => {
    expect(caesarCipher('abc', -3)).toBe('xyz');
    expect(caesarCipher('abc', 29)).toBe('def');
  });
});