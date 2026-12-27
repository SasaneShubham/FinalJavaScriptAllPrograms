
// ============================================================
// 1. What is an Operator?
// ============================================================
// An operator is a symbol or keyword that tells JavaScript
// to perform a specific operation on one or more values.
//
// Operators are used to perform:
// 1. Mathematical operations
// 2. Comparison operations
// 3. Logical operations
// 4. Assignment operations
// 5. Other operations

// 1. Arithmetic Operators

let a=10;
let b=40;


console.log("Addition :", a+b);
console.log("Subtraction :",b-a);
console.log("Multiplication :" ,a*b);
console.log("Division :", b/a);
console.log("Modulus :", b%a);

// 8. Exponentiation (**)
// ============================================================
// Exponentiation is used to calculate the power of a number.

console.log("Exponentiation :",a ** 3);  //10*10*10
console.log("-" .repeat(23));
// 10. Increment and Decrement Operators

// ++ → Increment the value by 1
// -- → Decrement the value by 1

let count=5;

console.log(count);   //5
console.log(++count); //6
console.log(++count); //7

console.log(count++); //7
console.log(count);   //8

console.log(--count); //7
console.log(--count); //6

console.log(count--); //6
console.log(count);   //5

console.log("-" .repeat(23));
console.log("// 16. Assignment Operators");

// 16. Assignment Operators
// ============================================================
// Assignment operators are used to assign or update values.
// =    → Assign
// +=   → Add and assign
// -=   → Subtract and assign
// *=   → Multiply and assign
// /=   → Divide and assign
// %=   → Modulus and assign
// **=  → Exponentiation and assign

let num= 20;
console.log(num);
num += 30;
console.log("add :",num);

num -=10;
console.log("sub :",num);

num *=2;
console.log("mul :",num);

num /=20;
console.log("div :",num);

num **=4;
console.log("exp :",num);

num %=5;
console.log("modulus :",num);

console.log("-" .repeat(23));