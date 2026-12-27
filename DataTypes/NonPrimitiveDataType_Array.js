// ============================================================
// 2. Array
// ============================================================

// An array is an ordered collection of values.
//
// Each value inside an array is called an element.
//
// Elements are accessed using their index.
//
// Array index always starts from 0.

let fruits=["Mango", "Banana", "Grapes", "Chiku", "Papaya", "Cherries"];

console.log(fruits);

// 3. Accessing Array Elements

console.log(fruits[3]);
console.log(fruits[0]);
console.log(fruits[5]);
console.log(fruits[9]);

console.log(typeof(fruits));

console.log(Array.isArray(fruits));

console.log("-" .repeat(23));

// JavaScript arrays can store different types of values
// in the same array.

let arr=['Rahul' , 23, "Sabale", true, null , undefined, 34232n];

console.log(arr);
console.log(arr[3]);
console.log(arr[6]);
console.log(arr[1]);