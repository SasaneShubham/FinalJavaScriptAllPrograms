// Default Parameters in JavaScript
// ============================================================

// A default parameter is a value assigned to a parameter
// when no argument is passed for that parameter.

/*
Syntax:

function functionName(parameter = defaultValue) {
    // Code
}
*/
//Default parameter

function greet(name = "Guest"){
    console.log("Welcome : ", name);
}
greet();    // Welcome :  Guest
greet("Shubham");  //Welcome :  Shubham

console.log("----------------------------------------");

//Default browser
function openBrowser (browser = "Chrome"){
    console.log(`Opening ${browser} Browser`)
}
openBrowser();
openBrowser("Edge");

console.log("----------------------------------------");

//Multiple Parameters

function info(name="Shubham", profile="QA lead", company="Synechron" ){

    console.log(` ${name} is ${profile} from ${company} company`);
}

info();                           // Shubham is QA lead from Synechron company
info("Rahul", "Manager", "KPIT"); // Rahul is Manager from KPIT company 
info("Sarita" , "Boss");          // Sarita is Boss from Synechron company

console.log("----------------------------------------");

//Missing argument

function add( num1, num2){
    console.log(num1 + num2);

}
add(10);   //NaN
add(10,10);  //20
add(10,20,22);  //30

console.log("----------------------------------------");

//Multiple parameters with undefined values

function clientInfo (EmpName="Shubham", Account, Id){
    console.log(`Employee name is ${EmpName} , Account is ${Account} and ID is ${Id}`);
}
clientInfo(); // Employee name is Shubham , Account is undefined and ID is undefined
clientInfo("Rohit" ,"Quality");  //Employee name is Rohit , Account is Quality and ID is undefined