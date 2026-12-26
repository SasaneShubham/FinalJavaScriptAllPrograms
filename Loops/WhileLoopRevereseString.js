
let str="Shubham";

let rev="";

let lastIndex=str.length-1;

while(lastIndex >= 0){
    
    rev= rev + str[lastIndex];
    lastIndex--;
}
console.log("rev string is :" + rev);