
let num=121;
let original=num;
let reverse=0;

while(num > 0){
    let digit= num % 10;
    reverse= reverse * 10 + digit;
    num =Math.floor(num/10);
}

if(reverse==original){
    console.log("Palendrome No");
}
else{
    console.log("Not Palendrome No");
}

console.log("-------------Using Ternary Operator--------------------------");

let result= reverse==original ? "Palendrome No" : "Not Palendrome";
console.log(result);

