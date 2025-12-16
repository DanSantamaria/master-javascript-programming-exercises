function getAllKeys(obj) {
  // your code here
  let keys = [];
  
  for(let elm in obj) {
    //console.log(elm)
    keys.push(elm)
  }
  return keys;
}

let output = getAllKeys({name: "Sam", age: 25, hasPets: true});
console.log(output); // --> [ 'name', 'age', 'hasPets' ]
