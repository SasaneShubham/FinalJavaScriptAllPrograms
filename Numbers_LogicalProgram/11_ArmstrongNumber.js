
let num=153;
let original=num;
let sum=0;

while(num>0){
    let digit = num % 10;
    sum= sum + digit ** 3;
    num=Math.floor(num/10);
}
console.log(sum);

if(original === sum){
    console.log(`${original} is Armstrong no`)
}
else{
    console.log("Not armstrong no");
}