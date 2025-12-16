function getEvenLengthWordsAtProperty(obj, key) {
    // your code here
    if(!obj[key] || obj[key].length === 0 || !Array.isArray(obj[key])) {
      return [];
    }
    const arr = obj[key];
    
    return arr.filter(word => word.length % 2 === 0);
}

let obj = {
  key: ['a', 'long', 'game']
};
let output = getEvenLengthWordsAtProperty(obj, 'key');
console.log(output); // --> ['long', 'game']
