// Q2. Check if String is Palindrome 
// Write a function that checks whether a string reads the same forward and backward (case
// insensitive). 
// Input:"Madam" 
// Output:true 
// Input:"Playwright" 
// Output: false

function isPalendrome(newStr){

newStr= newStr.toLowerCase();
let revstr= "";

for(let i=newStr.length-1;i>=0;i--){
    revstr=revstr + newStr[i];
}
if(newStr === revstr){
    console.log("true");
}
else{
    console.log("false")
}
}
isPalendrome("Madam");
isPalendrome("Playwright");