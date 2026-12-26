
const prices=[42947, 63533, 25322, 96855,75937];

let largest=prices[0]; 

for(let i=1; i<prices.length; i++){

    if(prices[i]>largest){  
       
        largest=prices[i];  
    }
    
}
console.log(`largest no: ${largest}`);