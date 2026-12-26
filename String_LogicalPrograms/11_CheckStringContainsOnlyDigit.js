
let str="12345";
let count=0;

for(let i=0; i<str.length; i++){

    if(str[i] >="0" && str[i] <="9"){

        count++;
    }
}

    if(count === str.length && str.length>0){
        console.log("Only Digit");
    }
    else{
        console.log("Not have digit");
    }
