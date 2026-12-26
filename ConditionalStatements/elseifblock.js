
let marks=40;

if( marks >= 90){
    console.log("Grade : A+");
}
else if( marks >= 75){
    console.log("Grade: A");
}
else if( marks >= 65){
    console.log("Grade: B");
}
else if( marks >= 55){
    console.log("Grade: C");
}
else{
    console.log("Fail");
}

console.log("------------------------------------");


let id= "Admin";
let pass= "Admin123";
let otp= true;

if( id === "Admin" && pass === "Admin123"){

    console.log("Please enter OTP which is send on your mob no");

    if(otp){
        console.log("OTP verified");
        console.log("Logged in Successfully...");
    }
}
else{
    console.log("Incorrect id/pass...Please enter valid credentials")
}


console.log("------------------------------------");

let hasCard= true;
let balance= 5000;
let withdrawl=2000;
let pinCorrect=true;

if(hasCard){
    console.log("Card detected successfully.....");

    if(pinCorrect){
        console.log("Correct Pin entered");

        if(withdrawl<balance){
            let remainingCash =balance-withdrawl;
            console.log("Balance Amount: " + balance);
            console.log("Dispensing Cash: " + withdrawl);
            console.log("Remaining Amount: " + remainingCash); 

        }
        else{
            console.log("Withdrawl amount is greater then Balance amount");
        }

    }
    else{
        console.log("Incorrect Pin......Please enetered correct pin");
    }
}
else{
    console.log("Card did not detected");
}
