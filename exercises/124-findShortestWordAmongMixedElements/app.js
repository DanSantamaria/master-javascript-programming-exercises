function findShortestWordAmongMixedElements(arr) {
    // your code here
    if(arr.length === 0) return '';
      
    let newArr = [];
    for(const elm in arr) {
      if(typeof arr[elm] === 'string') {
        newArr.push(arr[elm]);
      }
    }
  
    if(newArr.length === 0) return '';
   
    let shortest = newArr[0]; 
    for(const word of newArr) {
      if(word.length < shortest.length){
        shortest = word;
      } 
    }   
  return shortest;  
}

let output = findShortestWordAmongMixedElements([4, 'two', 2, 'three']);
console.log(output); // --> 'two'
