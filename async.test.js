import { describe, expect, test } from '@jest/globals';

function fetchEntry(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === '001') {
        resolve({ id: '001', status: 'archived' });
      } else {
        reject(new Error('Entry not found'));
      }
    }, 10);
  });
}

describe('Testing asynchronous code', () => {
  test('resolves an entry with async/await', async () => {
    const entry = await fetchEntry('001');
    expect(entry).toEqual({ id: '001', status: 'archived' });
  });

  test('asserts resolved value with .resolves', async () => {
    await expect(fetchEntry('001')).resolves.toStrictEqual({
      id: '001',
      status: 'archived',
    });
  });

  test('rejects missing entry with .rejects', async () => {
    await expect(fetchEntry('999')).rejects.toThrow('Entry not found');
  });

  test('catches rejection in try/catch with expect.assertions', async () => {
    expect.assertions(1);
    try {
      await fetchEntry('404');
    } catch (error) {
      expect(error.message).toBe('Entry not found');
    }
  });
});