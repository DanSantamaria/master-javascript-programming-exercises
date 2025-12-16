function getElementsUpTo(array, n) {
  // your code here
  let arrF = array.slice(0, n);
  return arrF;
}

let output = getElementsUpTo(['a', 'b', 'c', 'd', 'e'], 3) 
console.log(output); // --> ['a', 'b', 'c']
