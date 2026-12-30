// ARRAY METHODS
// Common Array Methods:
//
// 1. push()
// 2. pop()
// 3. shift()
// 4. unshift()
// 5. splice()

let testCase= ["TC1","TC2","TC3","TC4","TC5"];

//push
testCase.push("TC6","TC7");
console.log("Push",testCase);     //[ 'TC1', 'TC2', 'TC3', 'TC4', 'TC5', 'TC6', 'TC7' ]
//pop
testCase.pop();
console.log("Pop",testCase);     //Pop [ 'TC1', 'TC2', 'TC3', 'TC4', 'TC5', 'TC6' ]

//shift
testCase.shift();
console.log("Shift",testCase);   //Shift [ 'TC2', 'TC3', 'TC4', 'TC5', 'TC6' ]

//unshift
testCase.unshift("TC1");
console.log("unshift",testCase); //unshift [ 'TC1', 'TC2', 'TC3', 'TC4', 'TC5', 'TC6' ]

// 5. splice()
// ============================================================

// splice() → Used to ADD, REMOVE, or REPLACE elements
// at any position in an array.
//
// Syntax:
//
// array.splice(startIndex, deleteCount, item1, item2, ...);
//[ 'TC1', 'TC2', 'TC3', 'TC4', 'TC5', 'TC6' ]
let removed1=testCase.splice(2,1);
console.log("Removed element from index 2: ", removed1);      //Removed element from index 2:  [ 'TC3' ]


let removed2=testCase.splice(2,2);
console.log("Removed element from index 2 & 3: ", removed2);  //Removed element from index 2 & 3:  [ 'TC4', 'TC5' ]

//Add element using splice
testCase.splice(2,0,"TC3");
console.log("Add Element:" ,testCase);                   //Add Element: [ 'TC1', 'TC2', 'TC3', 'TC6' ]

testCase.splice(0,0,"TC0");
console.log("Added new element at starting: ",testCase); //Added new element at starting:  [ 'TC0', 'TC1', 'TC2', 'TC3', 'TC6' ]

// 5.4 REPLACE ELEMENTS USING splice()
console.log("// 5.4 REPLACE ELEMENTS USING splice()------------");

testCase.splice(4,0, "Passed");
console.log(testCase);               //[ 'TC0', 'TC1', 'TC2', 'TC3', 'Passed', 'TC6' ]


testCase.splice(0,1,"Failed");
console.log(testCase);              //[ 'Failed', 'TC1', 'TC2', 'TC3', 'Passed', 'TC6' ]


//4. REMOVE EVERYTHING AFTER INDEX
testCase.splice(2);
console.log(testCase);             //[ 'Failed', 'TC1' ]