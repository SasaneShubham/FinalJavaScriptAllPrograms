// let was introduced in ES6 (2015).

// let is the modern and safer way to create variables
// whose value may change during program execution.

let percentage=45;
console.log(percentage);

// 1. Cannot be re-declared in the same scope

let name1="Shambhu";
//let name1="Shubham";
// SyntaxError: Identifier 'color' has already been declared

// 2. Can be re-assigned

let age=23;
age =54;

console.log(age);

// 3. Block-scoped

// A variable declared using let inside a block
// can only be accessed within that block.
//
// Blocks include:
// if
// else
// for
// while


let x=24;
if(true){
    let y=55;
    console.log(y);
    console.log(x);
}
//console.log(y);
console.log(x);