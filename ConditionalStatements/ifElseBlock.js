
let marks =45;

if(marks >= 35){

    console.log("Congratulations you are Pass...")
}
else{
    console.log("Sorry you are fail");
}

console.log("------------------------------------");


let password="Shubh@2323";
let input= "Sasane@431";

if( password === input){
    console.log("Welcome to dashboard");
    console.log("Loading data.....");
}
else{
    console.log("Incorrect pass ,please try again later.....")
}

console.log("------------------------------------");

let  num=34;

if( num % 2 ===0){
    console.log("Given num is even no");
}
else{
    console.log("It is odd num");
}

console.log("------------------------------------");

let orderAmount= 1200;

if (orderAmount > 1000){

    let discount= orderAmount * 0.10;
    let finalAmount= orderAmount - discount;

    console.log("Discount Amount : "+ discount);
    console.log("FinalAmount is : "+ finalAmount);

}
else{

    console.log("Order Amount is less then 1000 , so no Discount");
}