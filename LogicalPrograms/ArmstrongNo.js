// What is an Armstrong Number?

// For a 3-digit number, if the sum of the cubes of its digits equals the original number, it is an Armstrong number.

// For 153:

// 1³ + 5³ + 3³
// 1 + 125 + 27 = 153


let num = 153;
let original = num;
let sum = 0;

while (num > 0) {
    let digit = num % 10;  //3   //5   //1
    sum = sum + (digit * digit * digit);  //3*3*3=27    //5*5*5=125+27 =152  //1*1*1=1+152=153
    num = Math.floor(num / 10); //15   //1  //0
}

if (sum === original) {
    console.log(original + " is an Armstrong number");
} else {
    console.log(original + " is not an Armstrong number");
}

console.log("-----------------------------------------------");
//To calculate the armstrog no of 4 digit use same logic as above just in line no 17 do the
//  multiplication 4 times.


let num1 = 1634;
let original1 = num1;
let sum1 = 0;

while (num1 > 0) {
    let digit = num1 % 10;  //3   //5   //1
    sum1 = sum1 + (digit * digit * digit * digit);  //3*3*3=27    //5*5*5=125+27 =152  //1*1*1=1+152=153
    num1 = Math.floor(num1 / 10); //15   //1  //0
}

if (sum1 === original1) {
    console.log(original1 + " is an Armstrong number");
} else {
    console.log(original1 + " is not an Armstrong number");
}