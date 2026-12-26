
let number = 2345;
let sum = 0;

while (number > 0) {
    sum = sum + (number % 10);  //5  //9 //12 //14  
    number = Math.floor(number / 10); //234  //23  //2  //0
}

console.log(sum);

