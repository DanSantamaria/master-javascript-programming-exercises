function multiply(num1, num2) {
    // your code here
    let product = 0;

    for(let i = 0; i < Math.abs(num1); i++ ){
        product += Math.abs(num2);
    }
    
    if((num1 < 0 && num2 > 0) || (num1 > 0 && num2 < 0)) {
      product = -product;
    }
       
    return product;    

}

let output = multiply(4, 7);
console.log(output); // --> 28
