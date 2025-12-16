// Write your function here
const getFirstElementOfProperty = (obj, key) =>
  Array.isArray(obj[key]) ? obj[key][0] : undefined;