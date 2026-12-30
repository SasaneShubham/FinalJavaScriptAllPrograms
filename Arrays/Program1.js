// ARRAYS IN JAVASCRIPT

let website= ["Facebook", "Amazon", "Flipcart", "WhatsApp"];

console.log(website);
console.log(website[1]);
console.log(website[0]);
console.log(website[5]);

//length
console.log("Length :", website.length);

// 6. MIXED DATA TYPES
console.log("// 6. MIXED DATA TYPES--------------------");

let mixData= ["Shubham", 83, 92.22, null, true, undefined, {lastName: 'Sasane'}];

console.log(mixData);

console.log("// 9. CREATING AN ARRAY - METHOD 2");
// 9. CREATING AN ARRAY - METHOD 2

let arr=  new Array(10,20,30,40,50);
console.log(arr);
console.log(arr[3]);

let ar1= new Array(5);
console.log(ar1);  //[ <5 empty items> ]
console.log(ar1.length);  //5