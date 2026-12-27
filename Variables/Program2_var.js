//7. Re-declaration
// ============================================================
// Re-declaration means creating a variable with the same name again using the same keyword.

var a=10;
var a=30;

console.log(a);

console.log("-" .repeat(23));
// 8. Re-assignment
// ============================================================
// Re-assignment means changing the value of an existing variable without using the declaration keyword again.

var color="blue";
color= "Red";
console.log(color);

console.log("-" .repeat(23));
// 9. Function Scope of var
// ============================================================
// var is function-scoped.
// var does NOT have block scope.

if(true){
    var name2="Sasane";
}
console.log(name2);

console.log("-" .repeat(23));
// 10. Hoisting with var
// ============================================================
// JavaScript moves the declaration of var variables to the top of their scope during the creation phase

console.log(fullName);
var fullName="Rahul Sabale";

console.log("-" .repeat(23));