function findPairForSum(array, number) {
  // your code here
  let newArr = array.filter((num) => num < number);
  
  for(let i = 0; i < newArr.length; i++) {
    for(let j = i + 1; j < newArr.length; j++) {
      //console.log(newArr[i],newArr[j])
      if(newArr[i] + newArr[j] === number) {
      return [newArr[i],newArr[j]];
      }
    }
  }
}

let pair = findPairForSum([3, 34, 4, 12, 5, 2], 9);
console.log(pair); // --> [4, 5]
