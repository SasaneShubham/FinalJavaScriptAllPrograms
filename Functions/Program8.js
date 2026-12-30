// IIFE = Immediately Invoked Function Expression
//
// An IIFE is a function expression that is executed
// immediately after it is created.
//
// IIFE is useful for:
// 1. Immediate execution
// 2. Creating a private scope
// 3. Avoiding unnecessary global variables
// 4. Executing initialization code

console.log("// 2. IIFE WITH VARIABLES----------------");

(function(){

let a=10;
let b=20;

console.log("Addition :", a+b);

}) ();

 //3. IIFE WITH PARAMETERS
 console.log("//3. IIFE WITH PARAMETERS----------------");

 (function (name, email) {

    console.log("Name :", name);
    console.log("Email :", email);
 
}) ("Shubham", "shubh23@gmail.com");

// 5. IIFE WITH RETURN VALUE
 console.log("// 5. IIFE WITH RETURN VALUE----------------");

 let result=(function(num1, num2){

    let mul= num1 * num2;
    return mul;
}) (20,30);

console.log(result);