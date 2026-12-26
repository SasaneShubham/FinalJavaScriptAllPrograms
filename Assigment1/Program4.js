console.log(Boolean(false));     // false
console.log(Boolean(0));         // false
console.log(Boolean(""));        // false
console.log(Boolean(null));      // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN));       // false
console.log(Boolean(0n));        // false
console.log(Boolean(-0));        // false

console.log("----".repeat(23));

console.log(Boolean(0));    //false 
console.log(Boolean(""));   //false 
console.log(Boolean(" "));   //true 
console.log(Boolean("0"));   //true 
console.log(Boolean([]));     //true 
console.log(Boolean(null));   //false 
console.log(Boolean(undefined));   //false 
console.log(Boolean(NaN));  //false 
console.log(Boolean(-1));  //true 
console.log(Boolean("false"));  //true 
console.log("----".repeat(23));
let a=12;
let b="12";
console.log(a==b); //true

let c=34;
let d="34";
console.log(c===d); //false


