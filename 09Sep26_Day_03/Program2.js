let a=`Hello`

//console.log(a)

a="Rohit"

console.log(a)
a="Rohit"
//let a="shubh"
console.log(a)



let firstName = "John";
let lastName = "Sharma";

let modern = `Hello ${firstName} ${lastName}`;
console.log(modern)

let s5 = "Test";

console.log(s5.charAt(4));


// let sym3 = Symbol("Hi");
// let sym4 = Symbol("Hi");

// console.log(sym3 === sym4)


let sym3 = Symbol("Hi");
let sym4 = Symbol("Hello");

console.log(sym3 == sym4)

let employee = {
    name: "John Doe",
    department: "Engineering",
    salary: 90000
};

console.log(employee);


console.log(employee["name"]);
console.log(employee["department"]);
console.log(employee["salary"]);


let c=["Sonal"];
console.log(Array.isArray(c));

let f; 
console.log(f); 
console.log(typeof f); 
console.log(1 + 2 + "3");
console.log(true + "hello");


console.log(Boolean(0)); 
console.log(Boolean("")); 
console.log(Boolean([])); 

let z=null;
console.log(typeof z);

let sentence = "Line 1 Line 2 Line 3";

console.log(sentence);

console.log("hello" - 1);



console.log(NaN == " "); 
console.log(NaN === 1); 

console.log(isNaN("hello")); 
console.log(isNaN(123)); 
console.log(isNaN("123")); 

console.log("*".repeat(24))
console.log(Boolean(undefined)); 
console.log(Boolean(NaN)); 
console.log(Boolean(null)); 
console.log(Boolean(false)); 

function test() { 
    let x = 10; 
    if (true) { 
        let x = 20; 
        console.log("Inside if:", x); 
    } 
    console.log("Outside if:", x); 
    
} 
test();
console.log("*".repeat(24))
let person = { name: "John", age: 25 }; 
person.age = 30; 
console.log(person); 
 person = { name: "Jane" }; 
console.log(person); 

console.log(0 / 0); 

let s = 5; 
console.log(s++); 
console.log(s); 
console.log(++s); 
console.log(s); 


console.log(0 || "hello"); 
console.log("" || "default"); 
console.log(null && "test"); 
console.log(1 && "Playwright"); 