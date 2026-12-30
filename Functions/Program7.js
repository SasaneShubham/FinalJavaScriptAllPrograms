// CALLBACK FUNCTION
// ============================================================

// A callback function is a function that is passed as an argument
// to another function and is executed by that function.
//
// Callback functions are commonly used for:
// 1. Executing one function after another
// 2. Asynchronous programming
console.log("// 1. BASIC CALLBACK FUNCTION--------------------------");

function outerFunction(callback){

    console.log("Calling outer function");

    //calling call back function
    callback();
}

function innerFunction(){
    console.log("Calling inner function");
}
outerFunction(innerFunction);

// 3. CALLBACK WITH PARAMETERS
console.log("// 3. CALLBACK WITH PARAMETERS--------------------------");

function greet(name, callback){

    console.log("Welcome home :", name);
    callback();
}
function message(){
    console.log("Come and learn Javascript");
}
greet("Shubham",message);

// 4. CALLBACK WITH RETURNED RESULT
console.log("// 4. CALLBACK WITH RETURNED RESULT--------------------------");

function calculation(a,b, callback){

    let result= a+b;
    callback(result);
}
function displayResult(result){

    console.log("Result :", result);
}
calculation(10,20,displayResult);