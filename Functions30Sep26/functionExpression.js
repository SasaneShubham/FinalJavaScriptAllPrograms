
let greet= function(){
       console.log("Hello Shubham!!!")
}

greet();     //Hello Shubham!!!
 
console.log("------------------------------------");

let add =function (a,b){
    let sum=a+b;
    console.log(sum);
}
add(10,20);   //30

console.log("------------------------------------");

const checkEvenOdd =function (num){

    if(num % 2 ===0){
        return "Even No";
    }
    else{
        return "Odd No";
    }
}
let result=checkEvenOdd(12);
console.log(result);