function computeProductOfAllElements(arr) {
  // your code here
  if(arr.length === 0) {
    return 0;
  }
  let total = 1;
  
  for (num of arr) {
    total*= num;
    //console.log(num + ' & ' + total) 
  }
  
  return total;

  
}

let output = computeProductOfAllElements([2, 5, 6]);
console.log(output); // --> 60
