import { describe, expect, test } from '@jest/globals';
import { slugify } from './slugify';

describe('slugify', () => {
  test('converts words into a lowercase hyphenated slug', () => {
    expect(slugify('Gothic Library Café')).toBe('gothic-library-cafe');
  });

  test('trims extra whitespace and collapses multiple spaces', () => {
    expect(slugify('   quiet   reading   room  ')).toBe('quiet-reading-room');
  });

  test('returns an empty string for empty or whitespace-only input', () => {
    expect(slugify('   ')).toBe('');
  });
});
