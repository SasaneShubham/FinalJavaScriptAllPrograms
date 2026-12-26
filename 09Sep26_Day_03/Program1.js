// ============================================================
// Types of Type Conversion
// ============================================================

// JavaScript has two main types of type conversion:
//
// 1. Implicit Conversion (Automatic)
// 2. Explicit Conversion (Manual)

// ============================================================
// 1. Implicit Conversion
// ============================================================

// Definition:
// JavaScript automatically converts one data type into
// another data type when required.
//
// The conversion is performed automatically by JavaScript.
// Dynamic Typing Example
let a=23;
console.log(typeof a);

a=true;
console.log(typeof a);

a="shubham";
console.log(typeof a);

a=null;
console.log(typeof a);
console.log("********" .repeat(12));
// 2. String Conversion with + Operator
// ============================================================

// Rule:
// If one operand of the + operator is a string,
// JavaScript converts the other operand to a string
// and performs string concatenation.

let x= "50" + 23;
console.log(x);

let y=34 + "23" +35;
console.log(y);

let z=34 + "#";
console.log(z);
console.log("********" .repeat(12));
// 3. Arithmetic Conversion
// ============================================================

// Arithmetic operators other than + generally convert
// values to numbers automatically.
//
// These operators include:
//
// -
// *
// /
// %

console.log("10" - 2 ); //8
console.log("10" / 2 ); //5
console.log("10" % 2 ); //0
console.log("10" * 2 ); //20
console.log("********" .repeat(12));
// Boolean Conversion in Arithmetic
// ============================================================

// In numeric operations:
//
// true  → 1
// false → 0

console.log(10-true);//9
console.log(10-false);//10
console.log(true + 2);//3
console.log(false-0);//0
console.log(true-false);//1
console.log(true+true);//2
console.log("********" .repeat(12));
// Null Conversion in Arithmetic
// ============================================================

// In numeric operations:
//
// null → 0

console.log(null+2); //2
console.log(null-0); //0
console.log(1+null); //1
console.log("********" .repeat(12));
// NaN
// ============================================================

// When JavaScript cannot convert a value into a valid number,
// the result can be NaN.
//
// NaN means:
// Not a Number

console.log("Test" - 10);
console.log("********" .repeat(12));
// Output:
// NaN

// "Test" cannot be converted into a valid number,
// so the arithmetic operation results in NaN.'

// 5. Falsy Values
// ============================================================

// Falsy values are values that are converted to false
// when used in a Boolean context.
//
// Important falsy values:
//
// false
// 0
// -0
// 0n
// ""
// null
// undefined
// NaN

console.log(Boolean(false));
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(0n));
console.log(Boolean(NaN));
console.log("********" .repeat(12));

// 6. Truthy Values
// ============================================================

// Truthy values are values that are converted to true
// when used in a Boolean context.
//
// Examples:

console.log(Boolean(true));
console.log(Boolean(1));
console.log(Boolean(" "));
console.log(Boolean(-4));
console.log(Boolean({}));
console.log(Boolean([10, 20]));

console.log("********" .repeat(12));
// 7. Type Conversion with ==
// ============================================================

// == is called Loose Equality.
//
// It compares values and can perform automatic type conversion
// before comparison.

console.log("34" == 34);//true
console.log("" == false);//true
console.log(" " == true);//false
console.log();
console.log();