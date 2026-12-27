// 1. Data Types in JavaScript
// ============================================================

// A data type tells JavaScript what kind of value is stored
// in a variable.
//
// Examples:
// Name → Text/String → "Raj"
// Age  → Number → 30

/*
JavaScript has two main categories of data types:

1. Primitive Data Types
   1. Number
   2. String
   3. Boolean
   4. Undefined
   5. Null
   6. BigInt
   7. Symbol

2. Non-Primitive Data Types
   1. Object
   2. Array
   3. Function
*/

//1. Primitive Data Types
// Number is used to store numeric values.

let a=10;
let b=40.22;
let c=+20;
let d=-34;

console.log(a);
console.log(b);
console.log(c);
console.log(d);

console.log(typeof(a));
console.log("-" .repeat(23));

// 3. Arithmetic Operations

console.log("Addition :", a+c);
console.log("Subtraction :",b-a);
console.log("Multiplication :" ,a*c);
console.log("Division :", c/a);
console.log("Modulus :", b%a);

console.log("-" .repeat(23));
// 5. String
// ============================================================

// A String is a sequence of characters enclosed inside quotes.

let name1="Shubham";
let surname= `Sasane`;
let middleName='Anil';

console.log(name1 + surname);
console.log("My surname is :",surname);
console.log(`My fullname is : ${name1} ${surname} ${middleName}`);
console.log(typeof(name1));

console.log("-" .repeat(23));

let sentence=`Line 1
Line 2
line 3`;

console.log(sentence);

console.log("-" .repeat(23));
// 3. Boolean
//It returns only 2 values i.e true or false

let isLoggedIn=true;
let isVisible=false;

console.log(isLoggedIn);
console.log(isVisible);
console.log(typeof (isLoggedIn));
console.log("-" .repeat(23));

//Boolean comparision
// Comparison operations return a Boolean value.
//
// >   → Greater than
// <   → Less than
// >=  → Greater than or equal to
// <=  → Less than or equal to
// ==  → Equal value
// === → Equal value and equal data type
// !=  → Not equal value
// !== → Not equal value or data type

let a1= 10;
let b1= 20;
let c1= 10;

console.log(a1>b1);  //false
console.log(a1<b1);  //true
console.log(a1==b1);  //false
console.log(a1==c1);  //true
console.log(a1===c1);//true
console.log(b1>=a1); //true
console.log(b1<=a1); //false
console.log("-" .repeat(23));

//Boolean Function

console.log(Boolean("")); //false
console.log(Boolean(0));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(-0n));
console.log(Boolean(" "));