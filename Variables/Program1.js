// ============================================================
// 4. Dynamic Typing
// ============================================================

// JavaScript is dynamically typed.
//
// We do not need to declare the data type of a variable.

let name1="Shubham";
let surname= `Sasane`;
let rollNo= 24;
let percentage= '94.33%';
let grade= 'A';

console.log(name1);
console.log(surname);
console.log(rollNo);
console.log(percentage);
console.log(grade);

console.log("-" .repeat(23));

var a=23;
var b=34;
console.log("addition:",a+b)

console.log("-" .repeat(23));

let studentName="Rahul";

console.log("Hello", studentName);
console.log("Bye " + studentName);
console.log(`Welcome ${studentName}`);

console.log("-" .repeat(23));
//Variable names can start with _ or $

let _value1=20;
let $value2=30;

console.log(_value1+$value2);

/*
Feature          var              let              const
--------------------------------------------------------------
Introduced       ES1 - 1997       ES6 - 2015       ES6 - 2015
Scope            Function         Block            Block
Re-declaration   Allowed          Not Allowed      Not Allowed
Re-assignment    Allowed          Allowed          Not Allowed
Initialization   Optional         Optional         Required
Use case         Legacy code      Changing value   Fixed reference
*/