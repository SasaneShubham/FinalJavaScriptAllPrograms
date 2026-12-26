
let num=8;
let count=0;

for(let i=1; i<=num; i++){
    if(num % 2 !== 0){
        count++;
    }
}
if(count > 0){
    console.log("Given no is Prime No");
}
else{
    console.log("Not a prime no");
}
