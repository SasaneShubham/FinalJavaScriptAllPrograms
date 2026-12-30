// 2. ARROW FUNCTION
// Arrow functions were introduced in ES6 (2015).
// They use the arrow operator => instead of the function keyword.
// Syntax:
// const functionName = (parameters) => {
//      // code
// };

console.log("// EXAMPLE 1: Arrow Function Without Parameters-------------------");

let greet= () =>{
        console.log("Hello Everyone!!!")
}
greet();

console.log("// EXAMPLE 2: Arrow Function with One Parameter-------------------");
// EXAMPLE 2: Arrow Function with One Parameter

let squareNO= (num) =>{
    let squ= num * num;
    console.log("Square :" ,squ);
}
squareNO(19);


console.log("// EXAMPLE 3: Arrow Function with return-------------------");
// EXAMPLE 3: Arrow Function with return

var modulus= (num1, num2) =>{

    let mod= num1%num2;
    return mod;
}
let result=modulus(100,3);
console.log("Modulus Ans : ",result);

console.log("Addition : ", result + 10);

