
let num = [2234, 5432, 6343, 1344, 4623, 8555];
let largest= num[0];

for(let i=1; i<=num.length; i++){

    if(num[i]> largest){
        largest= num[i];
    }
}
console.log(largest);


