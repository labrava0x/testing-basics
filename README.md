# ##Testing Practice

I wish I had something to say about my creative process, but as this was just testing practice there was no room for that. I made a lot of silly mistakes during this project, but made it work. Hopefully it is ready now for submission for TOP!

Unit testing practice project built with **Jest** and **Babel** for The Odin Project's JavaScript testing curriculum. All five required modules and test suites are implemented, verified, and pushed to GitHub.

## Setup & Tooling

* **Test Runner:** Jest (`npm test`)
* **ESM / CJS Support:** Configured with Babel (`babel.config.js` and `jest.config.js`) so ES module `import` and `export` statements work seamlessly in Jest.
* **Linting:** ESLint (`eslint.config.js`), runnable via `npx eslint src`.
* **Version Control:** Git & GitHub (`testing-practice2`), keeping test fixtures clean and free of personal strings.

## Implemented Modules & Test Suites

All implementation files and corresponding test files live inside `src/`:

1. **`capitalize`** (`src/capitalize.js` / `src/capitalize.test.js`)
   * Capitalizes the first character of a string while leaving the rest untouched.
   * Covers standard strings, mixed-case strings, single-character strings, and empty strings.

2. **`reverseString`** (`src/reverseString.js` / `src/reverse.String.test.js`)
   * Reverses a given string.
   * Covers standard words, strings with spaces and punctuation, single-character strings, and empty strings.

3. **`calculator`** (`src/calculator.js` / `src/calculator.test.js`)
   * Object exposing `add`, `subtract`, `divide`, and `multiply` methods for two numbers.
   * Covers basic arithmetic operations and division-by-zero error handling.

4. **`caesarCipher`** (`src/caesar.cipher.js` / `src/caesar.cipher.test.js`)
   * Shifts alphabetical characters by a given shift factor while keeping punctuation, spaces, and non-letters unchanged.
   * Covers wrapping from `z` to `a` (and `Z` to `A`), case preservation (`HeLLo` -> `KhOOr`), and punctuation/spacing (`Hello, World!` -> `Khoor, Zruog!`), testing the public `caesarCipher` interface.

5. **`analyzeArray`** (`src/analyze.array.js` / `src/analyze.array.test.js`)
   * Takes an array of numbers and returns `{ average, min, max, length }`.
   * Verified against `[1, 8, 3, 4, 2, 6]` returning `{ average: 4, min: 1, max: 8, length: 6 }`.