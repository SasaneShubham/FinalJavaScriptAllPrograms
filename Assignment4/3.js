// Q3. Count Vowels in a String 
// Count the number of vowels in the given string. 
// Input:"JavaScript Automation" 
// Output:9

let str= "JavaScript Automation";
str= str.toLowerCase();
let count=0;

for(let i=0 ;i<=str.length-1; i++){
    if("aeiou".includes(str[i])){

        count++;
    }
}
console.log(count);
