
let testCase= ["TC1","TC2","TC3","TC4","TC5"];

console.log(testCase);
console.log(testCase[2]);  //TC3
 
// 12. NEGATIVE INDEX USING at()
console.log("// 12. NEGATIVE INDEX USING at()");
console.log(testCase.at(-3)); //TC3
console.log(testCase.at(-1)); //TC5

// 2. DYNAMIC NATURE OF ARRAY
console.log("// 2. DYNAMIC NATURE OF ARRAY");

testCase.push("TC6", "TC7");
console.log(testCase);  //[ 'TC1', 'TC2', 'TC3', 'TC4', 'TC5', 'TC6', 'TC7' ]

testCase.pop();
console.log(testCase);  //[ 'TC1', 'TC2', 'TC3', 'TC4', 'TC5', 'TC6' ]

// 13. TRAVERSING AN ARRAY
console.log("// 13. TRAVERSING AN ARRAY------------------");

for(let i=0 ;i<=testCase.length-1; i++){
    console.log(testCase[i]);
}


// 14. UPDATING ARRAY ELEMENTS
console.log("// 14. UPDATING ARRAY ELEMENTS------------------");

testCase[0]="TC0";
console.log(testCase);  //[ 'TC0', 'TC2', 'TC3', 'TC4', 'TC5', 'TC6' ]
testCase[4]="Passed";
console.log(testCase);  //[ 'TC0', 'TC2', 'TC3', 'TC4', 'Passed', 'TC6' ]

