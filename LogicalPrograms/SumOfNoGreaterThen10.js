
let num= [22, 53, 4, 11, 5, 65, 2];
let sum=0;

for(let i=0; i<=num.length; i++){

    if(num[i] > 10){
        sum= sum + num[i];
    }
}
console.log(sum);