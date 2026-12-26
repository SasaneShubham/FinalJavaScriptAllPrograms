let n = 5;
let factorial = 1;
for (let i = 1; i <= n; i++) {

    factorial = factorial * i;
}
console.log(`Factorial of ${n} is ${factorial}`);
//console.log("Factorial of 5 is " + factorial);




console.log("*".repeat(20))
//using bigInt
let number = 20n;
let result = 1n;

for (let i = 1n; i <= number; i++) {
    result = result * i;
}

console.log(`Factorial of ${number} is ${result}`);