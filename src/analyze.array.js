export function analyzeArray(arr) {
  const length = arr.length;

  if (length === 0) {
    return {
      average: null,
      min: null,
      max: null,
      length: 0,
    };
  }

  let sum = 0;
  let min = arr[0];
  let max = arr[0];

  for (const num of arr) {
    sum += num;
    if (num < min) {
      min = num;
    }
    if (num > max) {
      max = num;
    }
  }

  return {
    average: sum / length,
    min,
    max,
    length,
  };
}
