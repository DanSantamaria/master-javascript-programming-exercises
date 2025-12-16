// Write your function here
function getElementsGreaterThan10AtProperty (obj, key) {
    if(!obj[key || obj[key].length === 0 ] || !Array.isArray(obj[key])) {
        return [];
    }
     return obj[key].filter(num => num > 10);
}