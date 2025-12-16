function isRotated(str1, str2) {
    // your code here
    let isRotated = true;
    const strConcat = str1 + str1; 
    //console.log(strConcat)
  
    if(str1.length === str2.length && strConcat.includes(str2)) {
      isRotated = true;
    }else {
      isRotated = false;
    }
    return isRotated;
  }
  
  console.log(isRotated('hello world', 'orldhello w')); // --> true
  console.log(isRotated('hello world', 'omrel wp')); // --> false
  
