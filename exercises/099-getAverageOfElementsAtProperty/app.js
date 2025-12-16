function getAverageOfElementsAtProperty(obj, key) {
  // your code here

    if(!obj[key] || obj[key].length === 0 || !Array.isArray(obj[key])) {
        return 0;
    }
    const arr = obj[key]
    let sum = 0;

    for( const num of arr) {
      sum += num;
    }

    return sum / arr.length;
    
}