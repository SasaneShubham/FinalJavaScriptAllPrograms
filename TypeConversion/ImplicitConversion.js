// JavaScript Type Conversion
// ============================================================

// Definition:
// Type Conversion is the process of converting one data type
// into another data type.

// JavaScript has two main types of type conversion:
//
// 1. Implicit Conversion (Automatic)
// 2. Explicit Conversion (Manual)

// Dynamic Typing Example
console.log("// 1.Dynamic Typing Example")


let a =20;
console.log(a);
console.log(typeof a);

a=true;
console.log(a);
console.log(typeof a);

a="shubham";
console.log(a);
console.log(typeof a);

a=[45]; //array
console.log(a);
console.log(typeof a);

console.log("-" .repeat(23));


// 2. String Conversion with + Operator
console.log("// 2. String Conversion with + Operator")

let str="12" + 33;
console.log(str);

console.log(12+ "23" +34);
console.log(10+ 30+ "22");

let sum ="23"+ 34;
console.log("String Addition : " ,sum);

console.log("-" .repeat(23));

// 3. Arithmetic Conversion

let b="20";
let c=40;

console.log("sub :" , c-b);
console.log("div :" , c/b);
console.log("mul :" , b+c);
console.log("mod :" , c%b);

console.log("-" .repeat(23));


// Boolean Conversion in Arithmetic
//true=1
//false=0

console.log("// Boolean Conversion in Arithmetic");

console.log(true+ true);
console.log(false+ true);
console.log(false+ false);
console.log(true -false);
console.log(true+ 1);
console.log(false +1);
console.log(true + "Hello"); //trueHello
console.log("-" .repeat(23));


// Null Conversion in Arithmetic
//null=0
console.log("// Null Conversion in Arithmetic")

console.log(null+ true);
console.log(null+ false);
console.log(null+ 9);

//NaN

console.log("test" -10); //NAN

console.log("-" .repeat(23));

// 7. Type Conversion with ==
console.log("// 7. Type Conversion with ==");

console.log("5" == 5); //true
console.log(4 == 4);  //true
console.log(true == 1);  //true
console.log(false == 0); //true
console.log(null == 0); //false 
console.log("" == false);  //true
console.log("-" .repeat(23));

// 8. Type Conversion with ===
console.log("// 7. Type Conversion with ===");

console.log("5" === 5); //false
console.log(4 === 4);  //true
console.log(true === 1);  //false
console.log(false === 0); //false
console.log(null === 0);  //false 
console.log("" === false);  //true


console.log("Completed");
