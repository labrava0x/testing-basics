import { describe, expect, test } from '@jest/globals';
import { capitalize } from './capitalize';

describe('capitalize', () => {
  test('capitalizes the first character of a lowercase string', () => {
    expect(capitalize('torrevieja')).toBe('Torrevieja');
  });

  test('preserves the rest of the string as-is', () => {
    expect(capitalize('gothic LIBRARY')).toBe('Gothic LIBRARY');
  });

  test('handles a single character string', () => {
    expect(capitalize('a')).toBe('A');
  });

  test('returns an empty string when given an empty string', () => {
    expect(capitalize('')).toBe('');
  });
});
