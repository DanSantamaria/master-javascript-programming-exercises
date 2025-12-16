function convertObjectToList(obj) {
  // your code here
  let list = [];
  
  for(elm in obj) {
    list.push([elm,obj[elm]])
  }
  return list;
}

let output = convertObjectToList({ name: 'Holly', age: 35, role: 'producer' });
console.log(output); // --> [ ['name', 'Holly'], ['age', 35], ['role', 'producer'] ]
