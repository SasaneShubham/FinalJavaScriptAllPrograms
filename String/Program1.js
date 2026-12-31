// 5. String
// ============================================================

// A String is a sequence of characters enclosed inside quotes.

let name1="Shubham";
let surname= `Sasane`;
let middleName='Anil';

// 3. STRING CONCATENATION

console.log(name1 + surname);
console.log("My surname is :",surname);
console.log(`My fullname is : ${name1} ${surname} ${middleName}`);
console.log(typeof(name1));

console.log("-" .repeat(23));

let sentence=`Line 1
Line 2
line 3`;

console.log(sentence);

console.log("-" .repeat(23));

// 4. STRING IMMUTABILITY
// ============================================================

// Strings are IMMUTABLE in JavaScript.
//
// Immutable means:
// Once a string is created, its individual characters
// cannot be changed directly

let str= "Javascript";
str[0]="P";

console.log(str);  //Javascript
// Arrays are mutable.

let numbers = [10, 20, 30];
numbers[0]=100;
console.log(numbers);  //[ 100, 20, 30 ]


console.log("-" .repeat(23));
// 8. STRING INDEXING
// ============================================================

// Strings are zero-indexed.

let str1= "Hello World";

console.log(str[0]);
console.log(str[1]);
console.log(str[2]);
console.log(str[3]);
console.log(str[11]);  //undefined

console.log("-" .repeat(23));
// 10. CONVERT VALUE TO STRING

let num=123;
console.log(typeof num);   //number

let str2= String(num);
console.log(typeof str2);  //string


// 11. EMPTY STRING

let name2= "";
let rollno= '';
let id=``;
 
console.log(name2.length);  //0
console.log(rollno.length);  //0
console.log(id.length); //0