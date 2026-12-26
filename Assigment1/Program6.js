console.log(true && false); //false
console.log(true || false); //true
console.log(!true);         //false
console.log(0 || "hello");  //hello
console.log("" || "default"); //default
console.log(null && "test");  //null
console.log(1 && "Playwright"); //Playwright

console.log("----".repeat(32));

let firstName="John";
let lastName="Doe";
let age=25;
let city="New York";

console.log(`My name is ${firstName}, I am ${age} years old and I live in ${city}`);