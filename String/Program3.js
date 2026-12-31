
let str = "JavascriptJ";

console.log(str.indexOf("J"));   //0
console.log(str.indexOf("J",1)); //10

console.log(str.lastIndexOf("J"));  //10

console.log("-".repeat(40));  

// indexOf()
// lastIndexOf()

let str1 = "Hello world Hello";     

console.log(str1.indexOf("Hello"));      //0
console.log(str1.indexOf("world"));      //6
console.log(str1.lastIndexOf("Hello"));  //12
console.log(str1.indexOf("Hi"));         //-1
console.log(str1.lastIndexOf("Hi"));     //-1

console.log("-".repeat(40)); 

// 3. startsWith()
// 4. endsWith()

console.log(str1.startsWith("Hello"));  //true
console.log(str1.endsWith("Hello"));    //true
console.log(str1.endsWith("Hello"));    //true
console.log(str1.startsWith("Hi"));     //false

console.log("-".repeat(40)); 

// 5. search()
// search() searches for a match using a string
// or a regular expression.
//
// It returns the index of the FIRST match.
// If no match is found, it returns -1.

let sentence = "Searching using regular expression";

let search= sentence.search(/regular/);
console.log(search);                  //16

console.log(sentence.search(/zi/));   //-1

let text1 = "Order12345";

console.log(text1.search(/[0-9]/));   // 5

console.log("-".repeat(40)); 
// 6. slice()

let text = "Javascript Programming";

console.log("text.slice() :",text.slice());      //Javascript Programming
console.log("text.slice(0) :",text.slice(0));     //Javascript Programming
console.log("text.slice(4) :", text.slice(4));     //script Programming
console.log("text.slice(11,15) :",text.slice(11,15)); //Prog
console.log("text.slice(-5,-1) :",text.slice(-5,-1)); //mming
console.log("text.slice(-1) :",text.slice(-1));    //g
console.log("text.slice(-1,-6) :", text.slice(-1,-6));    //blank 
console.log("slice(0, -12)  :", text.slice(0, -12));  //Javascript
console.log(text.slice(0,4));  //Java