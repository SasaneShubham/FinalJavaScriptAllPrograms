let num= [2324, 3452, 6464, 5865, 8766];

let largest =num[0];

for (let i=1; i<=num.length ;i++){

if(num[i] < largest){
largest=num[i];
}
}

console.log(largest);