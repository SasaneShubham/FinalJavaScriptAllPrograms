
let str="banana";
let ch="a";
let count=0;

for(let i=0; i<=str.length-1;i++){

    if(ch.includes(str[i])){

        count++;
    }
}
console.log("Count of chat 'a' is : ",count );