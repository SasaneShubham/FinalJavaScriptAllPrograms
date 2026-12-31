
// 1. substring()

let text = "JavaScript Playwright";

console.log(text.substring(0, 4));   // Java
console.log(text.substring(4, 10));  // Script
console.log(text.substring(11));     // Playwright
console.log(text.substring(-6, 4));  // Java
console.log(text.substring(4, 0));   // Java (indexes are swapped)

console.log("-".repeat(40));
// 2. replace()
let text2 = "JavaScript is powerful. JavaScript is simple";

console.log(text2.replace("J", "P"));             //PavaScript is powerful. JavaScript is simple
console.log(text2.replace("JavaScript", "Java")); //Java is powerful. JavaScript is simple

console.log("-".repeat(40));
// 3. replaceAll()
console.log(text2.replaceAll("JavaScript", "Playwright"));  //Playwright is powerful. Playwright is simple

console.log("-".repeat(40));
// 4. split()
let sentence = "JavaScript is a programming language";
console.log(sentence);         //JavaScript is a programming language
console.log(sentence.length);  //36 
console.log(sentence[2]);      //v

let words= sentence.split(" ");  //[ 'JavaScript', 'is', 'a', 'programming', 'language' ]
console.log(words);
console.log(words[3]);   //programming

let date="31/12/2026";
let split= date.split("/");
console.log(split);           //[ '31', '12', '2026' ]
console.log(split[0]);   //31
console.log(split[1]);   //12
console.log(split[2]);   //2026

console.log("-".repeat(40));
// 6. split() WITH LIMIT

let limited = "a,b,c,d,e";

console.log(limited.split(","));   //[ 'a', 'b', 'c', 'd', 'e' ]
console.log(limited.split(",",4)); //[ 'a', 'b', 'c', 'd' ]
console.log(limited.split(",",1)); //[ 'a' ]
console.log(limited.split(",",0)); //[]



console.log("-".repeat(40));
// 9. join()

let test = ["Java", "Python", "JavaScript", "C#", "Ruby"];

console.log(test.join("."));  //Java.Python.JavaScript.C#.Ruby
console.log(test.join(","));  //Java,Python,JavaScript,C#,Ruby
console.log(test.join("/"));  //Java/Python/JavaScript/C#/Ruby