
let orgStr = "12345";

let revStr= ""; //ma

for (let i=orgStr.length - 1; i>=0 ; i--){

    revStr=revStr + orgStr[i];
    
}


console.log(`original string is : ${orgStr}`);
console.log(`reverse string is : ${revStr}`);
