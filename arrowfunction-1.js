// Arrow Functions
// Shorter way to write functions. Automatically binds "this".

// Normal function
function add(x, y) {
  return x + y;
}

// Arrow function
const addArrow = (x, y) => x + y;

console.log(add(3, 2));       
console.log(addArrow(3, 2));  
// both will display 5