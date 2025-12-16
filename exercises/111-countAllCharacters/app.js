// Write your function here
function countAllCharacters(str) {

  if(str.length == 0) {
          return {}
      }

  let counts = {};
  
  for (const char of str) {
    if(counts[char]) {
      counts[char]++;
    } else {
      counts[char] = 1;
    }
  }
  return counts;
}