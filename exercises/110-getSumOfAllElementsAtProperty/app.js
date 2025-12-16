function getSumOfAllElementsAtProperty(obj, key) {
    // your code here
        if (!Array.isArray(obj[key]) || (obj[key].length === 0)) {
      return 0;
  }

  let total = 0;
  
  for (let i = 0; i < obj[key].length; i++) {
    total += obj[key][i];
  }
    return total;
}

let obj = {
    key: [4, 1, 8]
};
let output = getSumOfAllElementsAtProperty(obj, 'key');
console.log(output); // --> 13
