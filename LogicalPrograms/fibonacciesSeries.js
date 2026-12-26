//fibonaccies series
//Each number is the sum of the previous two numbers. 

let a=0;
let b=1;

console.log(a);
console.log(b);

for(let i=1; i<=7; i++){

   let c= a+b;
   console.log(c);
   a=b;
   b=c;
} 
