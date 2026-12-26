
let a ="Hello";
let b ='Bye';
let c =`Hi...`;

console.log(a);
console.log(b);
console.log(c);

// let line= "line1 
// line2
// line3";

//multiline
let line= `shubham
anil
sasane`;

console.log(line);
// shubham
// anil
// sasane

//length

let d ="Hello";
console.log(d.length);  //5

//char
console.log(d.charAt(1));  //e 
console.log(d.charAt(6));  ""

//call using index

console.log(d[3]);   //l
console.log(d[7]);   //undefined
 
//call using at()

console.log(d.at(-4));  //e
console.log(d.at(4));   //o
console.log(d.at(8));   //undefined

//uppercase

let names='shubham';
console.log(names.toUpperCase());   //SHUBHAM

let lastname= 'SASANE';
console.log(lastname.toLowerCase());   //sasane

//trim

let greet= "         hello         ";
console.log(greet.trim());    //hello

console.log(greet.trimStart());   //hello
console.log(greet.trimEnd());     //hello

//includes

let sent= "Shubham is good boy and do study regularly";

console.log(sent.includes("good"));   //true
console.log(sent.includes("bye"));    //false

//indexOf

let index= "JavascriptJ";

console.log(index.indexOf("J"));      //0
console.log(index.indexOf("J", 1));   //10

let repeated = "abc abc abc";
console.log(repeated.indexOf("c"));     //2

//lastindexof

console.log(index.lastIndexOf("a"));  //3
console.log(index.lastIndexOf("J"));  //10
console.log(repeated.lastIndexOf("c"));   //10


//startsWith

let url="https://www.facebook.com";
console.log(url.startsWith("https://"));   //true
console.log(url.startsWith("http://"));    //false

//endWith
 
console.log(url.endsWith("com"));    //true
console.log(url.endsWith(" com"));  //false

//search 

let sent1= "Shubham is good boy and do study regularly";

console.log(sent.search(/regularly/));   //33

console.log(sent.search(/bye/));    //-1

//slice

let text = "Javascript Programming";

console.log(text.slice(10));  // Programming
console.log(text.slice(4,9)); //scrip
console.log(text.slice(-8));  //gramming
console.log(text.slice(-10,-8));  //ro


