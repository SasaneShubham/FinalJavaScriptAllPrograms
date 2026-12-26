// String-based programs (12) 
// For string programs, remember: str.length gives the length, str[i] 
// gives a character, and strings start at index 0. 

// 1. Reverse a String 



let str="Shubham";

let reverseStr="";

for(let i=str.length-1; i>=0; i--){

reverseStr=reverseStr+ str[i];

}
console.log(reverseStr);