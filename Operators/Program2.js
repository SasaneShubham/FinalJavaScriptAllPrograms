// 23. Comparison Operators
// ============================================================
// Comparison operators are used to compare two values.
//
// The result of a comparison is always a Boolean:
// true or false
//
// ==   → Loose equality
// ===  → Strict equality
// !=   → Loose not equal
// !==  → Strict not equal
// <    → Less than
// >    → Greater than
// <=   → Less than or equal to
// >=   → Greater than or equal to

let a1= 10;
let b1= 20;
let c1= "10";

console.log(a1>b1);  //false
console.log(a1<b1);  //true
console.log(a1==b1);  //false
console.log(a1==c1);  //true
console.log(a1===c1); //false
console.log(b1>=a1); //true
console.log(b1<=a1); //false

console.log("-" .repeat(23));
console.log(a1 != b1);   //true
console.log(a1 !== b1);  //true


// 30. Loose Equality - Type Conversion Examples
// == can perform type conversion before comparison.

console.log("-" .repeat(23));
console.log("Loose Equality");
console.log(0 == true);   //false
console.log(1 == true);   //true
console.log("" == false); //true
console.log(" " == true); //false
console.log(-1 == false); //false
console.log("1" == true); //true

// 31. Strict Equality - No Type Conversion

console.log("-" .repeat(23));
console.log("Strict Equality");

console.log(12 === true);  //false
console.log("" ===false);  //false
console.log(" " === true); //false
console.log(null === false); //false
console.log(undefined  === true);  //false
console.log("1" === true);  //false
console.log(10 === 10);     //true