function squareElements(arr) {
  // your code here
  let newArr = [];
  for (let i=0; i < arr.length; i++) {
    //console.log(Math.pow(arr[i],2))
    newArr.push(Math.pow(arr[i],2))
  }
  return newArr;
  
}

let output = squareElements([1, 2, 3]);
console.log(output); // --> [1, 4, 9]
