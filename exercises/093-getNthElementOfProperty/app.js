// Write your function here
const getNthElementOfProperty = (obj, key, indx) =>
  Array.isArray(obj[key]) ? obj[key][indx] : undefined;