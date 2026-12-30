// 1. FUNCTION EXPRESSION
// A function expression is a function assigned to a variable.
//
// Syntax:
//
// const variableName = function (parameters) {
//     // code
// };

console.log("function expression using let-------------");

let usingLet= function(){
    console.log("Calling using let")
}
usingLet();

console.log("function expression using var-------------");

let usingVar= function(){
    console.log("Calling using var")
}
usingVar();

console.log("function expression using const-------------");

let usingConst= function(){
    console.log("Calling using const")
}
usingConst();

console.log("// EXAMPLE 2: Function Expression with Parameters-------------");

let checkBalance= function(balance){
    console.log("Available Balanace: ",balance);
}

checkBalance(2000);

// EXAMPLE 3: Function Expression with return
console.log("// EXAMPLE 3: Function Expression with return-------------");

var details=function(firstName, middleName, lastName){
    
    let fullName= firstName+" "+ middleName+" " + lastName;
    return fullName;
}

let name=details("Shubham", "Anil", "Sasane");
console.log(name);


// EXAMPLE 4: Using the Returned Value

console.log("// EXAMPLE 4: Using the Returned Value-------------");

let sum= function(a,b){
    let add= a+b;
    return add;
}
let result= sum(20,30);
console.log("Add: ",result);

console.log("Sub: " ,result-10);