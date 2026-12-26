// Q4. Find Duplicate Characters 
// Find all characters that appear more than once. 
// Input: "automation" 
// Output: ["a","t","o"]

let str= "automation";
let result= [];

for (let i=0; i<=str.length ;i++){

    if(str.indexOf(str[i]) !== str.lastIndexOf(str[i])){

        if(!result.includes(str[i])){
            result.push(str[i]);
        }
    }
}
console.log(result);