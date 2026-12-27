
// 1. Cannot be re-declared in the same scope

const a=10;
//const a=30; //SyntaxError: Identifier 'a' has already been declared

console.log(a); 

console.log("-" .repeat(23));

// 2. Cannot be re-assigned

const color="Blue";
color="White";

console.log(color); //TypeError: Assignment to constant variable.
console.log("-" .repeat(23));

// 3. Block-scoped


if(true){
    const name2="Sasane";
}
console.log(name2); //TypeError: Assignment to constant variable.

console.log("-" .repeat(23));


// 10. Hoisting with var
// ============================================================
// JavaScript moves the declaration of var variables to the top of their scope during the creation phase

console.log(fullName);   //ReferenceError: Cannot access 'fullName' before initialization
const fullName="Rahul Sabale";  

console.log("-" .repeat(23));