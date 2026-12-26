(function () {

    let username = "Ketan";
    let role = "QA Automation Engineer";

    console.log("Username:", username);
    console.log("Role:", role);

})();


console.log("-------------------------------------");
function outerFunction(abc) {

    console.log("Outer function is executing.");

    // Calling the callback function
    abc();
}

function innerFunction() {

    console.log("Inner function is executing.");
}
outerFunction(innerFunction);



function greet(name, callback) {

    console.log("Hello " + name);

    // Calling callback function
    callback();
}

function message() {

    console.log("Welcome to JavaScript");
}

greet("Rahul", message);




function calculate(a, b, callback) {

    let result = a + b;

    // Passing result to callback
    callback(result);
}

function displayResult(result) {

    console.log("Result:", result);
}

calculate(10, 20, displayResult);


let result = (function () {

    let a = 20;
    let b = 30;

    return a + b;

})();

console.log("Result:", result + 10);

console.log("---------------------------------")

let result0 = [];

console.log("---------------------------------")
console.log(result0);
console.log("Length:", result.length);

console.log("---------------------------------")
let mixedData = [
    "TC01",
    200,
    true,
    null,
    undefined,
    { status: "Pass" }
];

console.log(mixedData);


console.log("---------------------------------")
let emptyArray = new Array(4);

console.log(emptyArray);
console.log("Length:", emptyArray.length);

console.log("---------------------------------")


let testStatus = [
    "Pending",
    "Pending",
    "Pending"
];

console.log(testStatus);


// Update first element

testStatus[0] = "Passed";

console.log(testStatus);


// Update third element

testStatus[2] = "Failed";

console.log(testStatus);





// Elements can be added or removed during runtime.

let testCases = ["TC01", "TC02"];

console.log(testCases);


// Add an element at the end using push()

testCases.push("TC03");
testCases.push("TC-04");
testCases.push("TC-05");
console.log(testCases);




let pages = [
    "Home",
    "Dashboard",
    "Profile",
    "Settings"
];


console.log(pages.at(0)); 
console.log(pages.at(1)); 
console.log(pages.at(2)); 
console.log(pages.at(3));