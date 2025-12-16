function isIsogram(text) {
  // your code here
  let textMin = text.toLowerCase();
  let sum = 0;
  
  for(char of textMin) {
    //console.log(char)
    if(textMin.indexOf(char) !== textMin.lastIndexOf(char)){
      return false
    }
  }
  return true;
}

console.log(isIsogram("Camile")); // --> true
console.log(isIsogram("Camille")); // --> false
