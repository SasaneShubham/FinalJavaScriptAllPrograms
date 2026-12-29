
// It is divisible by 400 → ✅ Leap year
// OR it is divisible by 4 but not divisible by 100 → ✅ Leap year
// Otherwise → ❌ Not a leap year

let year =2026;

let result= year % 4 ==0 && year % 100 != 0 || year % 400 ==0 ? "Leap Year" : "Not a Leap Year";

console.log(result);

//--------------------------------------------------------------------------------

let marks=84;

let result1= marks>=90 ? "A+" 
          :  marks>=80 ? "A"
          :  marks>=70 ? "B"
          :  marks>=60 ? "C"
          :  marks>=50 ? "D"
          :  "Fail";
          
console.log(result1);         