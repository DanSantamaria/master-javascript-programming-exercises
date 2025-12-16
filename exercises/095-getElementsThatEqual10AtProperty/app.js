// Write your function here
function getElementsThatEqual10AtProperty (obj, key) {
    if(!obj[key] || obj[key].length === 0 || !Array.isArray(obj[key])) {
        return [];
    }

    return obj[key].filter(n => n === 10);
}