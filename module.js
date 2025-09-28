// Modules
// Helps to organize code by splitting it into separate files.

// file: math.js
export const add = (x, y) => x + y;
export const multiply = (x, y) => x * y;

// file: main.js
// import functions from math.js
import { add, multiply } from "./math.js";

console.log(add(4, 5));       //will display 9
console.log(multiply(3, 4));  //will display 12
