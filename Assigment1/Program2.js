//Number
let a =12;
let b= 23.22;
console.log(a);         //12
console.log(typeof a);  //number

//String
let names="Shubham";
let mailID="shubhsasane07@gmail.com";
console.log(names);         //Shubham
console.log(typeof names);  //String

//Boolean
let isloggedIn=true;
let isLogoDisplayed= false;
console.log(isloggedIn);         //true
console.log(typeof isloggedIn);  //boolean 

//Undefined
let c;
console.log(c);         //undefined
console.log(typeof c);  //undefined

//null
let value=null;
console.log(value);         //null
console.log(typeof value);  //object
//means currently it has no value

//BigInt
let numbers=452525252525256n;
console.log(numbers);          //452525252525256n
console.log(typeof numbers);   //bigint

//symbol
//With normal Symbol(), you cannot get true when comparing two separately created Symbols:
let sym1 = Symbol("Hi");
let sym2 = Symbol("Hello");
console.log(sym1 == sym2);  //false

//But you can get true using Symbol.for():
let sym3 = Symbol.for("Hi");
let sym4 = Symbol.for("Hi");

console.log(sym3 == sym4);   // true
console.log(sym3 === sym4);  // true