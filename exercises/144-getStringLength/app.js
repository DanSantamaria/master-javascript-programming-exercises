function getStringLength(string) {
    // your code here
    let sum = 0;
  
    for(char of string) {
        sum ++
    }
    return sum;
}

let output = getStringLength('hello');
console.log(output); // --> 5
