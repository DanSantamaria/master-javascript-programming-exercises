function listAllValues(obj) {
  // your code here
  let values = [];
  //console.log(obj.name)
  for(k in obj) {
    values.push(obj[k]);
  }
  return values;
}

let output = listAllValues({ name: 'Sam', age: 25, hasPets: true });
console.log(output); // --> [ 'Sam', 25, true ]
