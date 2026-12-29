// Common Type Conversion Functions
// ============================================================

// 1. String()
// 2. Number()
// 3. Boolean()
// 4. parseInt()
// 5. parseFloat()

// 1. String()
console.log("// 1. String()");

let s1= 23;
console.log(typeof(s1));

let s2= String(s1);
console.log(typeof(s2));

let s3= 13.22;
console.log(typeof(s3));

let s4= String(s3);
console.log(typeof(s4));

console.log("-" .repeat(23)); 

console.log(String(true));
console.log(String(false));
console.log(String(23.22));
console.log(String(12));
console.log(String(undefined));
console.log(String(null));
console.log(String(NaN));
console.log("-" .repeat(23)); 

// 2. Number()
console.log("// 2. Number()");

let p1= "23";
console.log(typeof (p1));

let p2= Number(p1);
console.log(typeof (p2));

let p3="23";
let p4="23";

console.log(p3+p4); //2323

console.log(Number(p3) + Number(p4)); //46

console.log(Number(true)); //1
console.log(Number(false)); //0
console.log(Number(null)); //0
console.log(Number("hello")); //NaN

console.log("-" .repeat(23)); 

// 3. Boolean()
console.log("// 3. Boolean()");

console.log("//falsy values");
//Boolean Function

console.log(Boolean("")); //false
console.log(Boolean(0));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(-0));
console.log(Boolean(NaN));
console.log(Boolean(0n));console.log("//truthy values");

console.log(Boolean(" "));
console.log(Boolean(1));
console.log(Boolean(+2));
console.log(Boolean([]));
console.log(Boolean(-10));
console.log(Boolean({}));

console.log("-" .repeat(23)); 

// 4. parseInt()
console.log("// 4. parseInt()");

let a1="2323PI";
console.log(typeof a1);

let a2=parseInt(a1);
console.log(a2);
console.log(typeof a2);

console.log(parseInt(122.234)); //122
console.log(parseInt("232.343HI")); //232
console.log(parseInt("hello"));  //NaN

console.log("-" .repeat(23)); 
// 5. parseFloat()

console.log("// 5. parseFloat()");

console.log(parseFloat("324.234TN ")); //324.234
console.log(parseFloat("34.434"));  //34.434
console.log(parseFloat("hello")); //NaN 