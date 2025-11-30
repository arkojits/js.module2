const nums = [];

while (true) {
  const n = Number(prompt("Enter a number:"));
  if (nums.includes(n)) {
    alert("Number already entered!");
    break;
  }
  nums.push(n);
}

nums.sort((a, b) => a - b);
console.log(nums);
