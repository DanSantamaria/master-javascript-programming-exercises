function detectOutlierValue(string) {
  let even = [];
  let odd = [];
  let nums = string.split(' ');
  
  for (let num of nums) {
    if (num % 2 === 0) even.push(num);
    if (num % 2 !== 0) odd.push(num);
  }
  
  let outlier = even.length < odd.length ? even : odd;
  
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === outlier[0]) {
      return i + 1;
    }
  }
}

// Third number is odd, while the rest of the numbers are even
console.log(detectOutlierValue("2 4 7 8 10")); // --> 3 

// Second number is even, while the rest of the numbers are odd
console.log(detectOutlierValue("1 10 1 1"))  // --> 2
