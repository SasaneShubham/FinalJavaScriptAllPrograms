// REST OPERATOR (...)
// ============================================================

// The rest operator (...) is used to collect
// multiple remaining values into a single array.
//
// Syntax:
//
// let [first, second, ...rest] = array;

let numbers=[10,20,30,40,50,60];

let[firstNumber, ...remaining]=numbers;

console.log("firstNumber :", firstNumber);  //firstNumber : 10
console.log("remaining :",remaining);      //remaining : [ 20, 30, 40, 50, 60 ]

console.log("----------------------------------------------");

// 2. REST WITH MULTIPLE VARIABLES
console.log("// 2. REST WITH MULTIPLE VARIABLES-------------------");

let marks= [53,86,63,75,88,35,77];

let[science, maths, ...remainingSubjects]=marks;

console.log("Science Marks: ", science);
console.log("Maths Marks: ", maths);
console.log("Remaining Subjects", remainingSubjects);

// 3. REST OPERATOR IN FUNCTION PARAMETERS
console.log("// 3. REST OPERATOR IN FUNCTION PARAMETERS---------------------");

function numbers1(...num){
    console.log(num);
}

numbers1(12,43,54,21,34,23,32); //[12,43,54,21,34,23,32]

// 4. NORMAL PARAMETER + REST PARAMETER


// Rest parameter must be the LAST parameter.

function printNumbers(first, ...remainingNumbers) {

    console.log("First Number:", first);
    console.log("Remaining Numbers:", remainingNumbers);
}

printNumbers(10, 20, 30, 40);

// 9. SPREAD SYNTAX
// ============================================================

/*
Spread syntax (...) expands iterable elements into
individual elements or arguments.
*/

let originalNumbers = [10, 20, 30];

let copiedNumbers = [...originalNumbers, 40];

console.log(originalNumbers); // [10, 20, 30]
console.log(copiedNumbers);   // [10, 20, 30, 40]

console.log(Math.max(...originalNumbers)); // 30