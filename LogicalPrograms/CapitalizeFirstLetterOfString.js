
let str= "javascript is a programming language";
let words = str.split(" ");

for(i=0 ; i<words.length ;i++){

    words[i]=words[i][0].toUpperCase() + words[i].slice(1);

}
console.log(words.join(" "));