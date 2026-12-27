// 5. Null
// ============================================================

// null means an intentionally empty value.

let ans= null;

console.log(ans);         //null
console.log(typeof(ans)); //object

console.log("-" .repeat(23));
// 7. BigInt
// ============================================================

// BigInt is used to store very large integer values.
//
// JavaScript Number can safely represent integers only up to:
//
// 2^53 - 1
//
// BigInt can represent integers larger than this limit.

let a=2324n;
 
console.log(a);          //2324n
console.log(typeof(a)); // bigint

console.log("-" .repeat(23));


// 8. Symbol
// ============================================================

// Symbol is used to create a unique value.
//
// Every Symbol is unique, even if the description is the same.


let sym1= Symbol("Hello");
let sym2= Symbol("Hello");

console.log(sym1);
console.log(sym2);
console.log(sym1==sym2);
console.log(typeof(sym1));