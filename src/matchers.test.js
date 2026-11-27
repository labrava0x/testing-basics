const { describe, expect, test } = require('@jest/globals');

describe('Jest matchers practice', () => {
  test('object and array value equality with toEqual', () => {
    const user = { name: 'Ada', roles: ['editor', 'reader'] };
    expect(user).toEqual({ name: 'Ada', roles: ['editor', 'reader'] });
    expect(user.roles).toContain('editor');
  });

  test('truthiness and numbers', () => {
    expect(null).toBeNull();
    expect(undefined).toBeUndefined();
    expect(0.1 + 0.2).toBeCloseTo(0.3, 5);
    expect(10).toBeGreaterThan(5);
    expect(4).not.toBe(5);
  });

  test('strings and throwing errors', () => {
    expect('gothic archive').toMatch(/gothic/);

    function fail() {
      throw new Error('boom');
    }
    expect(() => fail()).toThrow('boom');
  });
});