function transformEmployeeData(array) {
  // your code here
let result = [];

  for(let i = 0; i < array.length; i++) {
    let obj = {};
    for(let j = 0; j < array[i].length; j++){
      let key = array[i][j][0];
      let value = array[i][j][1];
      obj[key] = value
    }
    result.push(obj);
  }
  
  return result;
}
