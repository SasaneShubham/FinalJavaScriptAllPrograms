// 47. Type Conversion with + Operator

// The + operator can perform:
// 1. Addition
// 2. String concatenation
//
// If a string is involved with +,
// JavaScript can convert the other value to a str

console.log(1 + "2" + 3); //123
console.log(1 + 2 + "3"); //33
console.log("1" + 2 + 3); //123

console.log(1+2+3);  //6
console.log("Hello" +1 +3); //Hello13
console.log(1+"Hello"+3);   //1Hello3

// 48. Boolean Type Conversion in Arithmetic

console.log(true + true);     //2
console.log(false + true);    //1
console.log(false + false);   //0 
console.log(false + "hello"); //falsehello
console.log(12 + true);    //13
console.log(true + null);  //1
console.log(null + false); //0