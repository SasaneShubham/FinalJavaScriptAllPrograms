console.log("-----------concat---------");

let a = ["1", "2", "3"];
let b = ["4", "5", "6"];
let c = ["7", "8", "9"];

console.log(a.concat(b,c));
// [
//   '1', '2', '3',
//   '4', '5', '6',
//   '7', '8', '9'
// ]


console.log("-----------join---------");

let arr= ["Hello" , "User", "Welcome"];
console.log(arr.join("/"));   //Hello/User/Welcome
console.log(arr.join());      //Hello,User,Welcome
  

console.log("-----------indexOf---------");

let value= ["Hello" , "User", "Welcome", "Error", "Bug", "User", "Hello"];

console.log(value.indexOf("User"));  //1
console.log(value.indexOf("Bye"));   //-1

console.log("-----------lastindexOf---------");

console.log(value.lastIndexOf("User"));  //5 
console.log(value.lastIndexOf("Bye"));   //-1

console.log("-----------includes---------");

console.log(value.includes("Hello"));    //true
console.log(value.includes("Bye"));      //false

console.log("-----------sort---------");

let names= ["Shubham" , "Anil" , "Rahul" , "Tanmay" , "Chetan"];

console.log(names.sort());  //[ 'Anil', 'Chetan', 'Rahul', 'Shubham', 'Tanmay' ]

let num = [2, 3, 7, 9, 11, 4, 8];

console.log(num.sort());
// [
//   11, 2, 3, 4,
//    7, 8, 9
// ]

console.log("-----------at()---------");

let num1 = [2, 3, 7, 9, 11, 4, 8];

console.log(num1.at(1));   //3
console.log(num1.at(-4));  //9