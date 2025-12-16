// Write your function here
function getElementsLessThan100AtProperty (obj, key) {
    if(!obj[key] || obj[key].length === 0 || !Array.isArray(obj[key])) {
        return [];
    }

    return obj[key].filter(num => num < 100);
}