
//Function Declaration Examples.

//Simple function

function notice(){
      console.log("Tomorrow is Holiday");
}
notice();

console.log("---------------------------------------");

//Multiplication of 3 num

function mul(num1 , num2){
    console.log(num1 * num2);
}
mul(10, 20);

console.log("---------------------------------------");

//Check given no is even or odd

function noIsEvenOrOdd(num){
    if(num % 2 ==0){
        console.log(`Given ${num} is even no`);
    }
    else{
        console.log(`Given ${num} is odd no`);
    }
}
noIsEvenOrOdd(22);
noIsEvenOrOdd(11);

console.log("---------------------------------------");

//Table of any no mention in argument

function table(num){
 
    for(let i=1; i<=10; i++){
        console.log(`${num} X ${i} : ${num * i}`);
    }

}
table(15);
console.log("---------------------------------------");
table(95);

console.log("---------------------------------------");

//Area of Square

function areaOfSquare(num){
    console.log(` Area of square no ${num} is ${ num * num}`);
}

areaOfSquare(14);
areaOfSquare(10);