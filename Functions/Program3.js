
console.log("// Example 1: Return a Value--------------------------");
// Return Type / return Statement

// Example 1: Return a Value
function sub(num1, num2){
    return num1- num2;
}
console.log("Multiplication :",sub(100,50));   //50
 
function add(a,b){
    return a+b;
}
let result= add(30,20);   //50
console.log("Addition :",result);      //50

console.log("Additional Operation :",result + 50); //60

console.log("// Example 2: Return an Object---------------------");

function info(){
    return{
        name: "Shubham",
        lastName: "Sasane",
        salary : 920222
    };
}
let result1= info();
console.log(result1);

console.log("// Example 2: Return an Array---------------------");

function arr(){
    return [23, 43, 45, 65, 52];
}
let array= arr();
console.log(array);

console.log("// Example 5: Return Different Values Using Conditions---------------");

function checkNumber(num){

    if(num>0){
        return "Positive no"
    }
    else if(num < 0){
        return "Negative no"
    }
    return "Zero"
}

let check= checkNumber(-13);
console.log(check);

console.log("// 5. Return Boolean - Login Validation--------------------");

function access(username, password){

    if(username== "Admin" && password== "admin123"){
        return true;
    }
    return false;
}

let result2= access("Admin" , "admin123");
console.log(result2);

console.log("// 5. Function Declaration Hoisting------------------------");

greet();

function greet(){
    console.log("Good Morning!!!")
}

