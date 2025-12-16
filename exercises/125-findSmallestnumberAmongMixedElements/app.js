  function findSmallestNumberAmongMixedElements(arr) {
    // your code here
    if(arr.length === 0) return 0;
    
    const numbers = arr.filter(num => typeof num === 'number');
    if(numbers.length === 0) return 0;
    
    let smallest = numbers[0]
    
    for(num of numbers) {
      if(num < smallest){
        smallest = num;
      }
    }
    
    return smallest;
  }

  let output = findSmallestNumberAmongMixedElements([4, 'lincoln', 9, 'octopus', 1]);
  console.log(output); // --> 4
