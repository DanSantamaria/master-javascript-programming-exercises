function getElementsAfter(array, n) {
  // your code here
  let arr1 = array.slice(n + 1);
  return arr1;

}

let output = getElementsAfter(['a', 'b', 'c', 'd', 'e'], 2); 
console.log(output); // --> ['d', 'e']
