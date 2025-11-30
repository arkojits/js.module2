function even(arr) {
  const result = [];
  for (const num of arr) {
    if (num % 2 === 0) {
      result.push(num);
    }
  }
  return result;
}

const numbers = [2, 7, 4, 9, 12];
console.log("Original:", numbers);

const evens = even(numbers);
console.log("Even numbers:", evens);
