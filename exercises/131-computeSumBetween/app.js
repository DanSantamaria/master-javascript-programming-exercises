function computeSumBetween(num1, num2) {
    // your code here
    let total = 0;
    for (let i = num1; i < num2; i++) {
        total += i;
    }
    return total;

}

let output = computeSumBetween(2, 5);
console.log(output); // --> 9
