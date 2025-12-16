function findShortestElement(arr) {
    // your code here
      if(arr.length === 0) {
        return "";
    }
  let shortest = arr[0];
  for(str of arr){
    if(str.length < shortest.length){
      shortest = str;
    }
  }
  return shortest;

}

let output = findShortestElement(['a', 'two', 'three']);
console.log(output); // --> 'a'