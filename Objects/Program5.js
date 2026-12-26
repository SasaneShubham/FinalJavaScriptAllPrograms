console.log("----------rest operators in array--------------");

let numbers= [98,64,75,27,74,86,13];

let [first, second, ...restnumber]=numbers;

console.log(first);
console.log(second);
console.log(restnumber);
console.log(numbers);

console.log("----------rest operators in function--------------");

function add (...numbers){
    console.log(numbers);
      let sum=0;

      for(let number of numbers){
        sum=sum+number;
      }
      console.log(sum);
}
add(10,20,30);


console.log("----------spread syntax--------------");


let originalNo=[10,30, 20, 50, 90];
let newNo =[...originalNo, 40];

console.log(originalNo);
console.log(newNo);
console.log(Math.max(...originalNo));
console.log(Math.min(...originalNo));

console.log("----------Swapping 2 no--------------");

let firstNo=200;
let secondNo=300;

[firstNo, secondNo]=[secondNo, firstNo];
console.log(firstNo);
console.log(secondNo);