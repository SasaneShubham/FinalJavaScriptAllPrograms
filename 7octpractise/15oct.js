//fibonaccies series
//Each number is the sum of the previous two numbers. 

let a = 0;
let b = 1;

console.log(a);  //0
console.log(b);  //1

for (let i = 1; i <= 7; i++) {
    let c = a + b;   
    console.log(c);  //1  //2  //3   //5

    a = b;  //1     //1   //2   //3
    b = c;  //1     //2   //3   //5
}