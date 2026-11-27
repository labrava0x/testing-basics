const ALPHABET_SIZE = 26;
const UPPER_A = 65;
const LOWER_A = 97;

function normalizeShift(shift) {
  return ((shift % ALPHABET_SIZE) + ALPHABET_SIZE) % ALPHABET_SIZE;
}

function shiftCharCode(code, base, normalizedShift) {
  const offset = code - base;
  return base + ((offset + normalizedShift) % ALPHABET_SIZE);
}

function shiftCharacter(char, normalizedShift) {
  const code = char.charCodeAt(0);
  if (code >= UPPER_A && code < UPPER_A + ALPHABET_SIZE) {
    return String.fromCharCode(shiftCharCode(code, UPPER_A, normalizedShift));
  }
  if (code >= LOWER_A && code < LOWER_A + ALPHABET_SIZE) {
    return String.fromCharCode(shiftCharCode(code, LOWER_A, normalizedShift));
  }
  return char;
}

export function caesarCipher(str, shift) {
  const normalizedShift = normalizeShift(shift);
  return [...str].map((char) => shiftCharacter(char, normalizedShift)).join('');
}
