function transformFirstAndLast(array) {
  // your code here
  let obj = {};
  const first = array[0];
  const last = array[array.length - 1];

  for(let i = 0; i < array.length; i++) {
    obj = {[first]:last}
  }
  
  return obj;
  
}

let arr = ['Queen', 'Elizabeth', 'Of Hearts', 'Beyonce'];
console.log(transformFirstAndLast(arr)); // --> { Queen: "Beyonce" }
