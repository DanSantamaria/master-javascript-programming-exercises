function getLengthOfShortestElement(arr) {
    // your code here
    if (arr.length === 0) {
      return 0;
    }
    let shortest = arr[0].length;
    for (num of arr) {
      if(num.length < shortest) {
      shortest = num.length  
      } 
    }
    return shortest;
}

let output = getLengthOfShortestElement(['one', 'two', 'three']);
console.log(output); // --> 3
