// It is divisible by 400 → ✅ Leap year
// OR it is divisible by 4 but not divisible by 100 → ✅ Leap year
// Otherwise → ❌ Not a leap year
let year=2000;

if(year % 4 === 0){

    if(year % 100 === 0 ){
        
        if(year % 400 === 0){
            console.log("Leap Year");
        }
        else{
            console.log("Not leap year");
        }
    }
    else{
        console.log("Leap Year")
    }
}
else{
    console.log("Not a leap year");
}
