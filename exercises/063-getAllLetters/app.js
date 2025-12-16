function getAllLetters(str) {
    // your code here
    let newArr = [];
    for (let i = 0; i < str.length; i++) {
        newArr.push(str[i]);    
    }
    return newArr; 
}

let output = getAllLetters('Radagast');
console.log(output); // --> ['R', 'a', 'd', 'a', 'g', 'a', 's', 't']
