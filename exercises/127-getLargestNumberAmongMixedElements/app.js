function getLargestNumberAmongMixedElements(arr) {
    // your code here
  if(arr.length === 0) return 0;
  
  let largestNum = 0;
   
  for(num of arr) {
    if(typeof num === 'number' && num > largestNum) {
      largestNum = num;
    }
  }
    return largestNum;
}

let output = getLargestNumberAmongMixedElements([3, 'word', 5, 'up', 3, 1]);
console.log(output); // --> 5
