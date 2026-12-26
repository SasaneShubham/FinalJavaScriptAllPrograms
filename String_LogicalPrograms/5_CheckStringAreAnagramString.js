

let str1="care";
let str2="race";

let a=str1.split("").sort().join("");
let b=str2.split("").sort().join("");

console.log(a);
console.log(b);

if(a==b){
    console.log("Given String is Anangram STring");
}
else{
    console.log("Not a Anagram String");
}