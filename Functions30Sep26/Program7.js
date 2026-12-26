//Example 1: Return a Value
function mul(a,b){
    return a*b;
}
let result=mul(10,20);
console.log("Multiplication is", result);


console.log("---------------------------------------");

// Example 2: Function Without return

function add(i, l){
    console.log(i+l);
}
add(20,40);

console.log("---------------------------------------");

// Example 3: Return an Object

function details(names, rollno, percentage, marks){
    return{
        Name : names,
        Rollno : rollno,
        Percentage: percentage,
        Marks  : marks
    }
}

let info=details("Shubham", 23, 98.33, 90);
console.log(info);

console.log(info.Name);
console.log(info.Percentage);
console.log(info["Marks"]);

console.log("---------------------------------------");

// Example 4: Return an Array

function colors(){
   return ["Red", "White", "Green", "Yellow", "Pink"];
}
let rang= colors();
console.log(rang);


console.log("---------------------------------------");

// Example 5: Return Different Values Using Conditions

function checkPosNegNO(num){

    if(num>0){
        return "Positive No";
    }
    else if(num<0){
        return "Negative No";
    }
    else{
        return "Zero No";
    }
}
let result1= checkPosNegNO(-11);
console.log(result1);


console.log("---------------------------------------");


// Example 6: Return Boolean

function checkEvenOddNo(num){
    return num % 2 == 0;
}
let check=checkEvenOddNo(10);
console.log(check);