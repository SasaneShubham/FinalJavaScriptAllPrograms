// 37. Logical Operators
// 38. Logical AND (&&)
// ============================================================

// AND returns true only when BOTH conditions are true.
//
// Truth Table:
//
// A       B       Result
// ----------------------
// true    true    true
// true    false   false
// false   true    false
// false   false   false

let age =20;
let hasID= true;
let has =false;

console.log(age >=18 && hasID);  //true
console.log(age <=18 && hasID);  //false
console.log(has && hasID);       //false
console.log(age>=18 && has);     //false

console.log("-" .repeat(35));
// 39. Logical OR (||)

// A       B       Result
// ----------------------
// true    true    true
// true    false   true
// false   true    true
// false   false   false

console.log(age >=18 || hasID);  //true
console.log(age <=18 || hasID);  //true
console.log(has || hasID);       //true
console.log(age>=18 || has);     //true
console.log(age<=18 || has);     //false

console.log("-" .repeat(35));

// 41. Logical Operators with Non-Boolean Values
// 42. AND (&&) with Values
// ============================================================

// For &&:
// If the first value is falsy,
// JavaScript returns the first value.
//
// If the first value is truthy,
// JavaScript evaluates and returns the second value.

console.log(0  && true);   //0
console.log("Hello"  && 10);  //10
console.log(true && false);   //false
console.log(1 && 0);         //0
console.log(true && 32);     //32
console.log('true' && -34);   //-34

console.log("-" .repeat(35));

// 43. OR (||) with Values
// ============================================================

// For ||:
// If the first value is truthy,
// JavaScript returns the first value.
//
// If the first value is falsy,
// JavaScript evaluates and returns the second value.


console.log(0  || true);   //true
console.log("Hello"  || 10);  //Hello
console.log(true || false);   //true
console.log(10 || 0);         //10
console.log(true || 32);     //true
console.log('true' || -34);   //true

console.log("-" .repeat(35));
// 44. Ternary Operator
// ============================================================

// Ternary operator is a short form of if...else.

let age1= 11;

let status= age>=18 ? "Eligible to vote" : "Not Eligible" ;
console.log(status);

