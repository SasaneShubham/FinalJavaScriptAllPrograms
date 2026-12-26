var a=10;
a=20;
console.log(a); //20
var a=30;
console.log(a); //30

let b="Shubham";
b="Sasane";
console.log(b); //Sasane

// const c=true;
// c=false;
// console.log(c);
// //output error=TypeError: Assignment to constant variable.

console.log("*".repeat(30));

// var is function scope- Can be accessed outside the block.
if(true){
    var s=10;
    var t=20;
    console.log(s); //10
}
console.log(t); //20

//We can redeclare and re-assign the value using var keyword
var a=10;
a=20;           //reassign
console.log(a); //20
var a=30;       //redeclare
console.log(a); //30

//let and const are block scope because it cannot be accessed outside the block.

if (true){
    let k="Hi";
    console.log(k);   //Hi
}
//console.log(k);       //ReferenceError: k is not defined

//using let keyword we can re-assign the value but we cannot re-declare it.
let l="Shubham";
l="Sasane";      //re-assign
console.log(l);  //Sasane

//let l="Anil";  //cannot redeclare

//const cannot be re-declared or reassigned.

const c=true;
c=false;
console.log(c);
//output error=TypeError: Assignment to constant variable.

//var is hoisted and initialized with undefined.
console.log(z);  //undefined
var z="Hello";

//let is hoisted but not initialized.
console.log(e);  
let e="Hello";       //ReferenceError: Cannot access 'e' before initialization

//It is hoisted but remains in the Temporal Dead Zone until the declaration is reached.
//The period between entering the scope and reaching the declaration is called the Temporal Dead Zone (TDZ).
console.log(x); // Assignment to constant variable.
const x = 10;
