

// let num=121;
// let original=num;
// let reverse =0;

// while(num>0){
//     let digit = num % 10;
//     reverse =reverse * 10 + digit;
//     num =Math.floor(num);
// }
// console.log(reverse);

// if(original === reverse){
//     console.log("Given no is palendrome no");
// }
// else{
//     console.log("Not a palendrome no");
// }










let num =121;
let original=num;
let reverse=0;

while(num > 0){
    let digit= num % 10;
    reverse =  reverse * 10 + digit;
    num= Math.floor(num/10);
}
console.log(reverse);
if(original==reverse){
    console.log("Palendrome no");
}
else{
    console.log("Not palendrome")
}