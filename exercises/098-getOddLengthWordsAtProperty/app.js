// Write your function here
function getOddLengthWordsAtProperty (obj, key) {
    if(!obj[key] || obj[key].length === 0 || !Array.isArray(obj[key])) {
        return [];
    }

    return obj[key].filter(num => num.length % 2 !== 0);
}