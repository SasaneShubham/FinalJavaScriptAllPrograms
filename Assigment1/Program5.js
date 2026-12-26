// console.log(a);  
// console.log(b);  
// var a = 5;  
// let b = 10;

// function test() { 
//     var x = 10; 
//     if (true) { 
//         var x = 20; 
//         console.log("Inside if:", x); 
//     } 
//     console.log("Outside if:", x); 
// }
// test();

console.log("---".repeat(23));

function test() { 
    let x = 10; 
    if (true) { 
        let x = 20; 
        console.log("Inside if:", x); 
    } 
    console.log("Outside if:", x); 
} 

test(); 
// const name1 = "Playwright";  
// name1 = "Selenium";  
// console.log(name1);

// const z=12;
// z=23;
// console.log(z);

const person = { name: "John", age: 25 }; 
person.age = 30;  
console.log(person);  
// person = { name: "Jane" };  
// console.log(person);

console.log(5 % 2);   //1
console.log(10 % 3);  //1
console.log(2 ** 3);  //8
console.log(10 / 0);  //infinite
console.log(-10 / 0); //-infinte
console.log(0 / 0);   //NaN

let a = 5; 
console.log(a++); //5
console.log(a);   //6
console.log(++a); //7
console.log(a);   //7