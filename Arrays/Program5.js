
// SLICE() METHOD
// slice() is used to extract a portion of an array
// and return it as a NEW array.
// Important:
// slice() DOES NOT modify the original array.

// Syntax:
// array.slice(startIndex, endIndex);

// startIndex → Included
// endIndex   → Excluded

// If endIndex is not provided,
// elements are extracted until the end of the array.

 let numbers = [10, 20, 30, 40, 50, 60];
console.log(numbers);      //[ 10, 20, 30, 40, 50, 60 ]

let result=numbers.slice(1,3);
console.log(result);      //[ 20, 30 ]

let result1=numbers.slice(3,4);
console.log(result1);    //[ 40 ]

let result2=numbers.slice(1);
console.log(result2);    //[ 20, 30, 40, 50, 60 ]

let length=numbers.length;
let a=numbers.slice(2,length);
console.log(a);         //[ 30, 40, 50, 60 ]

//5. EXTRACT LAST TWO ELEMENTS USING NEGATIVE INDEX
let num= numbers.slice(-2);
console.log(num);        //[ 50, 60 ]

let num1= numbers.slice(-3,-1);
console.log(num1);       //[ 40, 50 ]

