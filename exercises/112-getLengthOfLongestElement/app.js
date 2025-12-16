function getLengthOfLongestElement(arr) {
    // Your code here
    if (arr.length === 0) {
        return 0;
    }
    let longest = 0;
    for (const str of arr) {
      console.log(str.length);
      if (str.length > longest) {
        longest = str.length
      }      
    }
    return longest;
    
}

let output = getLengthOfLongestElement(['one', 'two', 'three']);
console.log(output); // --> 5
