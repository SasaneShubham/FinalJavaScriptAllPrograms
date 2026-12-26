// JavaScript provides three keywords to declare variables:
// 1. var
// 2. let
// 3. const

// 3. Naming Rules for Variables
// ============================================================
// Rule 1 - Variable names can start with a letter.

let num=12;
let name1="Shubham";
let bollean=true;
let percentage=89.22;

console.log(num);
console.log(name1);
console.log(bollean);
console.log(percentage);


// 3. Naming Rules for Variables
// ============================================================
// Rule 2 - Variable names can start with _ or $

let $rowNo= 44;
let _name1= "Sasane1";
 
console.log($rowNo);
console.log(_name1);



// Rule 3 - Variable names cannot start with a number.
//
// Incorrect:
// let 455Demo = "Test";


// Rule 5 - Spaces are not allowed in variable names.
//
// Incorrect:
// let first Name = "Ketan";

//correct
let firstName="Shivam";
let lastName= "Girme";

console.log("firstName: " +firstName );
console.log("lastName: " +lastName );

// Rule 6 - Do not use JavaScript reserved keywords as variable names.
//
// Examples of reserved keywords:
// if
// else
// for
// while
// let
// const
// var
// class
// function
//
// Incorrect:
// let if = "Test";
// let for = "Demo";

console.log("5" * 2); //10
console.log(Boolean([]));

console.log(NaN == NaN);

console.log("100" -null);
console.log('abv'/ 1);

console.log(Boolean(-0));
console.log(0 || "hello"); 
console.log(null && "test");
console.log(1 && "Playwright");