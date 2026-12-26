
let num =[23,55,23, 64, 75];

let smallest= num[0];

for(let i=1; i<=num.length; i++){

    if(num[i] < smallest){
        smallest= num[i];
    }
}
console.log(smallest);