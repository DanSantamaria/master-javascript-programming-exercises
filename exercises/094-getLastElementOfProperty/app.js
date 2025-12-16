// Write your function here
const getLastElementOfProperty = (obj, key) =>
    Array.isArray(obj[key])? obj[key][obj[key].length - 1] : undefined; 