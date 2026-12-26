console.log("hello" / 2); //NaN 
console.log(Number("abc")); // NaN
//Type conversion 
let a ="12";
let b= 33;
console.log(a+b); //1233


let num = "123";

let result = Number(num);

console.log(result);        // 123
console.log(typeof result); // number

console.log("*".repeat(23));

let num1 = "123";
let result1 = Number(num1);
console.log(result1);        // 123
console.log(typeof result1); // number

console.log(Number("50"));     // 50
console.log(Number("3.14"));   // 3.14
console.log(Number(true));     // 1
console.log(Number(false));    // 0

console.log(Boolean(0));        // false
console.log(Boolean(1));        // true
console.log(Boolean("Hello"));  // true
console.log(Boolean(""));       // false

console.log(parseInt("100tdd")); // 100
console.log(parseInt("4.233"));  // 4

console.log(parseFloat("4.233"));    // 4.233
console.log(parseFloat("123.45ABC")); // 123.45

console.log("--------".repeat(29));
console.log("5" + 3);     //53  (It converts number into string) 
console.log("5" - 3);     //2  (It’s a arthematic conversion happening here) 
console.log("5" * "2");   //10 (It’s a arthematic conversion happening here) 
console.log("hello" - 1);  //0  


console.log(10 == "10");     //true 
console.log(10 === "10");  //false 
console.log(0 == false);     //false 
console.log(0 === false);  //false 

let k; 
console.log(k); 
console.log(typeof k); 
let l = null; 
console.log(l); 
console.log(typeof l); 

console.log(1 + "2" + 3);     //123 
console.log(1 + 2 + "3");     //33

console.log(true + true);     //2 
console.log(true + false);    //1 
console.log(false + false);   //0 
console.log(true + "hello");  //truehello

  
console.log(NaN == NaN);      //true 
console.log(NaN === NaN);   //true 
 console.log(isNaN("hello"));   //true 
console.log(isNaN(123));        //false  
console.log(isNaN("123"));     //true

