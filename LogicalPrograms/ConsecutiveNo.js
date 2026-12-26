// 7. Consecutive repeating characters

let str = "banana";
let result = "";
let count = 1;  //2  //3

for (let i = 1; i < str.length; i++) {

    if (str[i] === str[i - 1]) {
        count++;
    } else {
        result = result + str[i - 1] + count; //a3  //b3  //c3  //d3  
        count = 1;
    }
}
result = result + str[str.length - 1] + count;  //a3b3c3d3 + a3 

console.log(result);  //a3b3c3d3a3 