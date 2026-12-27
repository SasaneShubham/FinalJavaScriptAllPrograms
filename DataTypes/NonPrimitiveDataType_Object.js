// 1. Non-Primitive Data Types
// ============================================================

// Non-primitive data types are used to store complex data
// or collections of multiple values.
//
// Main non-primitive data types:
// 1. Object
// 2. Array
// 3. Function

let studentInfo={

    firstName: "Shubham",
    lastName : "Sasane",
    rollNo   :23,
    standard :"10th",
    percentage: '94.33%',
    grade     :`A+`
}

console.log(studentInfo);
console.log("-" .repeat(23));

// There are two common ways to access object properties:

// 1. Dot Notation
console.log(studentInfo.firstName);
console.log(studentInfo.percentage);

console.log("-" .repeat(23));
// 2. Bracket Notation
console.log(studentInfo["lastName"]);
console.log(studentInfo["grade"]);

console.log("-" .repeat(23));
// 8. Update Object Property

studentInfo.percentage='99.33%';

console.log(studentInfo.percentage);
console.log(studentInfo);

console.log("-" .repeat(23));

// 9. Add New Property

studentInfo.subject="Marathi";
studentInfo.school= 'J.E.S';

console.log("Added new values");
console.log(studentInfo);
console.log("-" .repeat(23));

// 10. Delete Object Property

delete studentInfo.standard;

console.log(studentInfo);
console.log("-" .repeat(23));

//typeOf Object

console.log(typeof(studentInfo));

console.log("-" .repeat(23));
