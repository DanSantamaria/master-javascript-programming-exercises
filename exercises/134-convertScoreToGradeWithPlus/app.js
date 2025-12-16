function convertScoreToGradeWithPlusAndMinus(score) {
    // your code here
    if (score > 100 || score < 0) return 'INVALID SCORE';
    else if (score > 97) return 'A+';
    else if (score > 92) return 'A';
    else if (score > 89) return 'A-';
    else if (score > 87) return 'B+';
    else if (score > 82) return 'B';
    else if (score > 79) return 'B-';
    else if (score > 77) return 'C+';
    else if (score > 72) return 'C';
    else if (score > 69) return 'C-';
    else if (score > 67) return 'D+';
    else if (score > 62) return 'D';
    else if (score > 59) return 'D-';
    else if (score >= 0) return 'F';
}

let output = convertScoreToGradeWithPlusAndMinus(91);
console.log(output); // --> 'A-'
