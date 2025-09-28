// Spread Operator (...)
// Allows expanding arrays or objects.

// Example with arrays
const nums1 = [2, 4, 6];
const nums2 = [8, 10, 12];

// Merge arrays
const merged = [...nums1, ...nums2];
console.log(merged); // [2, 4, 6, 8, 10, 12]

// Example with objects
const person = { name: "david" };
const details = { age: 45 };
const combined = { ...person, ...details };

console.log(combined); // { name: "david", age: 45 }
