

let num = [2234, 5432, 6343, 1344, 4623, 8555];
let smallest= num[0];

for(let i=1; i<=num.length; i++){

    if(num[i] < smallest){
        smallest= num[i];
    }
}
console.log(smallest);
