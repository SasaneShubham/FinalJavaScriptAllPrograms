let str= "Hello Javascript";

//chatAt()
console.log(str.charAt(3));    ///l
console.log(str.charAt(19));   //blank
console.log("-".repeat(40));

// 2. CHARACTER INDEXING
console.log(str[0]);           //H
console.log(str[1]);           //e
console.log(str[2]);           //l
console.log(str[19]);          //undefined
console.log("-".repeat(40));

//at()
console.log(str.at(-3));   //i
console.log(str.at(-8));   //v
console.log(str.at(-5));   //c
console.log(str.at(19));   //undefined
console.log(str.at());
console.log("-".repeat(40));

//length
console.log(str.length);    //16

console.log("-".repeat(40));

// 7. toUpperCase()

console.log(str.toUpperCase());

// 8. toLowerCase()

console.log(str.toLowerCase());

console.log("-".repeat(40));

// 9. trim()
let note=" Good Morning !!! ";

console.log(note.trim());           //Good Morning !!!

// 10. trimStart()

console.log(note.trimStart());      //Good Morning !!! 

// 11. trimEnd()
console.log(note.trimEnd());        // Good Morning !!!
  
// 12. includes()

console.log(note.includes("Good"));  //true