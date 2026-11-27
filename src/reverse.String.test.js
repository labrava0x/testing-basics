import { describe, expect, test } from '@jest/globals';
import { reverseString } from './reverseString';

describe('reverseString', () => {
  test('reverses a standard string', () => {
    expect(reverseString('lisbon')).toBe('nobsil');
  });

  test('reverses a string with spaces and punctuation', () => {
    expect(reverseString('hello, world!')).toBe('!dlrow ,olleh');
  });

  test('handles a single character string', () => {
    expect(reverseString('x')).toBe('x');
  });

  test('returns an empty string when given an empty string', () => {
    expect(reverseString('')).toBe('');
  });
});