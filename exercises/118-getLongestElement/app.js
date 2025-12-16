function getLongestElement(arr) {
    // your code here
    if (arr.length === 0) {
      return '';
    }
    let longest = '';
    for (num of arr) {
      if(num.length > longest.length) {
      longest = num;  
      } 
    }
    return longest;
    
}

let output = getLongestElement(['one', 'two', 'three']);
console.log(output); // --> 'three'
