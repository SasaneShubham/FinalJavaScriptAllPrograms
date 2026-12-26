
//function with parameters
function operations(num1 , num2){    //parameters

    let add=(num1+num2);
    let mul=(num1*num2);
    let div=(num1/num2);
    let modulus=(num1%num2);
    let sub=(num1-num2);

    console.log("add: ",add);
    console.log("mul: ",mul);
    console.log("div: ",div);
    console.log("modulus: ",modulus);
    console.log("sub: ",sub);
}

operations(100,50);  //arguments
console.log("-----------------------------");
operations(900,3);

console.log("-----------------------------");
//functions with operator Eg 2= Student info

function studentInfo(name , rollno, percentage, div){

    console.log("Name :", name);
    console.log("Rollno :", rollno);
    console.log("Percentage :", percentage);
    console.log("Div :", div);
}

studentInfo("Shubham", 23, 89, 'A');
console.log("-----------------------------");
studentInfo("Rohan", 24, 87, 'B');