
// 1. Cannot be re-declared in the same scope

let a=10;
//let a=30; //SyntaxError: Identifier 'a' has already been declared

console.log(a); 

console.log("-" .repeat(23));

// 2. Can be re-assigned

let color="Blue";
color="White";

console.log(color);
console.log("-" .repeat(23));

// 3. Block-scoped


if(true){
    let name2="Sasane";
}
//console.log(name2); //ReferenceError: name2 is not defined

console.log("-" .repeat(23));



// 10. Hoisting with var
// ============================================================
// JavaScript moves the declaration of var variables to the top of their scope during the creation phase

console.log(fullName);   //ReferenceError: Cannot access 'fullName' before initialization
let fullName="Rahul Sabale";  

console.log("-" .repeat(23));