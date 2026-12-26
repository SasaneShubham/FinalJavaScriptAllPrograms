//Q2. What is a ternary operator? Write the syntax and give an example. 

let age =20;

let result= age >= 18 ? "Adult" : "Minor" ;

console.log(result);  //Adult

//Q4. Explain the purpose of break and continue statements in loops with examples. 

for (let i=1; i<=10; i++) {
    console.log(i);
    if(i==5){
        break;
    }
}
console.log("-----------------------");

for(let a=1; a<=5; a++){

    if(a==3) {
        continue;
    }
    console.log(a);
}

console.log("-----------------------");
//Q5. Write a program that takes a number and checks whether it is positive, negative, or zero. 

function checkPossNegNo(number){
     
    if(number > 0){
        console.log(` Given number: ${number} is positive no`);
    }
    else if (number < 0){
        console.log(` Given number: ${number} is negative no`);
    }
    else{
        console.log(` Given number: ${number} is zero`);
    }
}
checkPossNegNo(14);

console.log("-----------------------");
//Q6. Write a program to check if a person is eligible to vote (age >= 18). 

function checkAgeEligibilty (age){

    if(age >= 18 ){
        console.log(`Eligible to vote`);
    }
    else{
        console.log(`Not Eligible to vote`);
    }
}
checkAgeEligibilty(20);   //Eligible to vote

console.log("-----------------------");
//Q7. Write a program that takes marks (0–100) and prints the grade:
//  - 90–100 → A - 80–89 → B - 70–79 → C - 60–69 → D - Below 60 → Fail 

let marks=75;

if(marks>=90 && marks<=100){
    console.log("Grade A");
}
else if (marks>=80 && marks<=89){
    console.log("Grade B");
}
else if (marks>=70 && marks<=79){
    console.log("Grade C");
}
else if (marks>=60 && marks<=69){
    console.log("Grade D");
}
else if(marks<=59){
    console.log("Fail");
}

console.log("-----------------------");
// Q9. Write a program to check if a year is a Leap Year or not. 

let year=2024;

let result1 = year % 4 ===0 && year % 100 !== 0 || (year % 400 === 0) ? "Leap Year" : "Not Leap Year";
console.log(result1);  //Leap Year

console.log("-----------------------");
//Q10. Write a program using switch...case that takes a day number (1–7) and prints the day 
// name (1 = Monday, 7 = Sunday). 

let day= 4;

switch (day){
    case 1:
    console.log("Monday");
    break;

    case 2:
    console.log("Tuesday");
    break;
 
    case 3:
    console.log("Wednesday");
    break;

    case 4: 
    console.log("Thursday");
    break;

    case 5:
    console.log("Friday");
    break;

    case 6:
    console.log("Saturday");
    break;

    case 7:
    console.log("Sunday");
    break;

    default:
    console.log("Invalid Day");    
}

//factorial

let num=5
let fact=1;

for(let i=num; i>=1; i--){
    fact=fact*i;   //1*5=5  5*4=20  20*3=60 60*2=120 120* 1=120  
}
console.log(fact);

console.log("-----------------------");
//Q12. Write a program using switch...case to create a simple calculator that takes two numbers and 
//an operator (+, -, *, /) and prints the result. 

let num1 =20;
let num2 =10;

let operator="-";

switch(operator){

    case "+":
    console.log("Addition :", num1+num2);
    break;

    case "*":
    console.log("Multiplication :" ,num1*num2);
    break;  
    
    case "/":
    console.log("Division :" ,num1/num2);
    break;   

    case "-":
    console.log("Subtraction :" ,num1-num2);
    break;   

    default:
    console.log("Invalid Operator");
}
console.log("-----------------------");

//Q14. What is the output of this nested ternary?  
let num3 = 0;  

let result3 = num3 > 0 ? "Positive" : num3 < 0 ? "Negative" : "Zero"; console.log(result3); 

console.log("-----------------------");
//Q15. Write a program to print numbers from 1 to 20 using a for loop.

for(let i=1 ;i<=20; i++){
    console.log(i);
}

console.log("-----------------------");
//Q16. Write a program to print all even numbers from 1 to 50.

for(let i=2; i<=50; i=i+2){
    console.log(i)
}

console.log("-----------------------");
//Q17. Write a program to find the sum of all numbers from 1 to 100 using a for loop. 

let sum=0;

for(let i=1 ;i<=100 ; i++){

    sum=sum+i;  
}
console.log(sum);  //5050

console.log("-----------------------");
//Q18. Write a program to print the multiplication table of a given number (e.g., 7). 

for(let i=1; i<=10; i++){

    console.log(`7 X 1 = ${7 * i}`);
}

console.log("-----------------------");
// Q20. Write a program to reverse a number using a loop. 
//(Example: 12345 → 54321)

let no= 12345;
let rev=0;  //0  5

for(let i=no; i>0 ;i=parseInt(i/10)){

    let mod= i % 10;  
    rev= rev * 10 + mod;    
    
}
console.log(rev);

console.log("-----------------------");
//Q21. Write a program using a while loop to print numbers from 10 down to 1 (reverse counting).

let i=10;

while(i>=1){

    console.log(i);
    i--;
}

console.log("-----------------------");
//Q22. Write a program using a while loop to find the sum of digits of a number. 
//(Example: 1234 → 1+2+3+4 = 10)

let numb =1234;
let sum1 =0;

while(numb > 0){

    let i = numb % 10;  //4 //3  //2  //1
    sum1 = i + sum1;    //4+0=4   4+3=7  7+2=9   9+1=10
    numb=parseInt(numb/10);
}
console.log("Sum of 1234 is: ",sum1); //10

console.log("-----------------------");

//Q23. Write a program to check if a number is a palindrome using a while loop. 
//(Example: 121 → Palindrome, 123 → Not Palindrome)

let n = 121;
let original = n;
let reverse =0;

while(n>0){

    let div= n % 10;   //1 //2 //1
    reverse = reverse * 10 + div;  //1  // 1*10 + 2=12   //12*10 +1=121
    n= parseInt(n/10);
}

     if(reverse == original){
        console.log(`${reverse} is palendrome no`);
    }
    else{
        console.log(`${reverse} is not palendrome no`)
    }

    console.log("-----------------------");

//Q24. Write a program to print the following star pattern using nested loops: 
// * 
// * * 
// * * * 
// * * * * 
// * * * * *

for (let i=1; i<=5; i++){

    for(let j=1 ;j<=i; j++){
        process.stdout.write("*");
    }
    console.log();
}

 console.log("-----------------------");

// Q25. Write a program to print a number triangle: 
// 1 
// 1 2 
// 1 2 3 
// 1 2 3 4 
// 1 2 3 4 5 

for (let i=1; i<=5; i++){

    for(let j=1 ;j<=i; j++){
        process.stdout.write(j + " ");
    }
    console.log();
}

console.log("-----------------------");

//Q26. Write a program to print an inverted star pattern: 
// * * * * * 
// * * * * 
// * * * 
// * * 
// * 

for (let i=1; i<=5; i++){
    for(let j=5; j>=i; j--){
        process.stdout.write("*");
    }
    console.log();
}

console.log("-----------------------");
//Q27. What will be the output? Explain the role of break.
for (let i = 1; i <= 10; i++) { 

    if (i === 5) { 
        break; 
    } 
    console.log(i); 
}

console.log("-----------------------");
//Q28. What will be the output? Explain the role of continue. 
for (let i = 1; i <= 10; i++) { 
    if (i % 3 === 0) { 
        continue; 
    } 
    console.log(i); 
}

console.log("-----------------------");
// Q29. Debug the following code. It should print numbers from 1 to 5, but it has a bug. 
// Find and fix

// let i1 = 1; 
// while (i1 <= 5) { 
//     console.log(i1); 
// }

console.log("-----------------------");
// Q30. Write a JavaScript program to check whether a given number is Prime or not using a loop.
//  (A prime number is divisible only by 1 and itself. Example: 7 → Prime, 10 → Not Prime) 

function checkPrimeNo(num){

    if(num % 2 ===0){
        console.log(`Give number ${num} is not prime no`);
    }
    else{
        console.log(`Given number ${num} is prime no`);
    }
}
checkPrimeNo(7);




