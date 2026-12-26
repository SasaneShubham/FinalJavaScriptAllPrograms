
const price=[47942,53356, 63636, 22543, 95583];

let smallest=price[0];

for(let i=1;i<price.length;i++){

    if(price[i]<smallest){
        smallest= price[i];
    }
}
console.log(`smallest no is : ${smallest}`);