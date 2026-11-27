function shiftCharCode(code, base, shift) {
  const normalizedShift = ((shift % 26) + 26) % 26;
  return base + ((code - base + normalizedShift) % 26);
}

function shiftChar(char, shift) {
  const code = char.charCodeAt(0);

  if (code >= 65 && code <= 90) {
    return String.fromCharCode(shiftCharCode(code, 65, shift));
  }

  if (code >= 97 && code <= 122) {
    return String.fromCharCode(shiftCharCode(code, 97, shift));
  }

  return char;
}

export function caesarCipher(str, shift) {
  return [...str].map((char) => shiftChar(char, shift)).join('');
}