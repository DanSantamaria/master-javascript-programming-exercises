function getLongestWordOfMixedElements(arr) {
    // your code here
    if(arr.length === 0) return '';
  
    const newArr = arr.filter(elm => typeof elm === 'string');
    if(newArr.length === 0) return '';
  
    let longest = newArr[0];
    for(word of newArr) {
        if(word > longest) {
            longest = word;
        }
    }
    return longest;
}

let output = getLongestWordOfMixedElements([3, 'word', 5, 'up', 3, 1]);
console.log(output); // --> 'word'
