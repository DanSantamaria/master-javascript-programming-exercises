function sumDigits(num) {
  let numString = num.toString();
  let total = 0;

  if (num < 0) {
    total -= Number(numString[1]); 
    numString = numString.slice(2); 
  }

  for (const char of numString) {
    total += Number(char);
  }

  return total;
}

let output = sumDigits(-316);
console.log(output); // --> 4
