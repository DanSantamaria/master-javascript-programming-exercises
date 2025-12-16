function isEvenWithoutModulo(num) {
    // your code here
    let even = false;
  
    if(num >= 0) {
        for(let i = 0; i <= num + 1; i += 2) {
        console.log(i)
        if(i === num) even = true;
        } 
    } else {
        for(let i = 0; i >= num - 1; i -= 2) {
        console.log(i)
        if(i === num) even = true;
        }
    }
    return even;
    
}

let output = isEvenWithoutModulo(8);
console.log(output); // --> true
