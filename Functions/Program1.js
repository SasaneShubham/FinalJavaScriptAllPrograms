console.log("Example 1: Function without Parameters");

function greet(){
    console.log("Good Morning!!!")
}

greet();

console.log("---------------------------------------------");

console.log("Example 1: Function with Parameters");

function addition(num1 , num2){
    let sum= num1+num2;
    console.log(sum);
}

addition(20,34);
addition(10,54);
addition(12,45);


console.log("---------------------------------------------");

console.log("Example 1: Function with Employee details");

function details(name, email, salary){

    console.log("Name :", name);
    console.log("Email:", email);
    console.log("Salary:", salary);
}

details("Shubham" , "shubham@gmail.com", 900000);
details("Rahul" , "rahul@gmail.com", 800000);
details("Soham" , "soham@gmail.com", 500000);

console.log("---------------------------------------------");

console.log("Example 1: Print table of 13 and 19 using functions");

function table(num){
    
    for(let i=1; i<=10; i++){
        console.log(`${num} X ${i}= ${num * i}`);
    }
}

table(13);
table(19);