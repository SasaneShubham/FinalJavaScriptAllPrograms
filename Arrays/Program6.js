
// 7. concat()
// ============================================================

// concat() combines two or more arrays
// and returns a NEW array.
//
// Important:
// concat() does NOT modify the original arrays.
//
// Syntax:
//
// array1.concat(array2, array3, ...);
console.log("Concat-------------------");


let arr1=[1,2,3,4];
let arr2=[5,6,7,8];
let arr3=[9,10,11];

arr4=arr1.concat(arr2);
console.log(arr4);

console.log(arr1.concat(arr2,arr3));

// join() converts all array elements into a STRING.
console.log("JOIN-------------------");

let scenario= ["Login Test", "Search Test", "Add to Cart", "Checkout Test" ,"Logout Test"];

console.log(scenario.join("/")); //Login Test/Search Test/Add to Cart/Checkout Test/Logout Test
console.log(scenario.join());    //Login Test,Search Test,Add to Cart,Checkout Test,Logout Test


// 9. reverse()
// ============================================================

// reverse() reverses the order of elements.
console.log("Reverse-------------------");

 let numbers = [10, 20, 30, 40, 50, 60];

 console.log(numbers.reverse());  //[ 60, 50, 40, 30, 20, 10 ]

 // 10. sort()
// ============================================================

// sort() sorts the elements of an array.

let fruits = ["Mango", "Banana", "Orange", "Apple"];
  
console.log("Sort: ", fruits.sort());  //Sort:  [ 'Apple', 'Banana', 'Mango', 'Orange' ]

let num= [23,53,13,56,21,64,75,32];
console.log("Sort No: ", num.sort());  //Sort No: [ 13, 21, 23, 32, 53, 56, 64, 75]

num.sort((a,b)=>a-b);
console.log("assending order :", num); 
// assending order : [
//   13, 21, 23, 32,
//   53, 56, 64, 75
// ]

num.sort((a,b)=>b-a);
console.log("descending order:", num);
// descending order: [
//   75, 64, 56, 53,
//   32, 23, 21, 13
// ]

// 11. includes()
// ============================================================

// includes() checks whether an element exists in an array.
console.log("includes-------------------");

let website= ["Facebook", "Amazon", "Flipcart", "WhatsApp"];

let result=website.includes("Facebook");
console.log(result);  //true

let result1=website.includes("flipcart");
console.log(result1);  //false


// 12. indexOf()
// ============================================================

// indexOf() returns the FIRST index of a specified element.

console.log(" indexOf()------------------");

let logs = ["info", "error", "warn", "error", "info", "error"];

//firstOccurence
let firstOccurencelogs=logs.indexOf("error");
console.log("firstOccurencelogs :",firstOccurencelogs);  //firstOccurencelogs : 1

//secondOccurence
let secondOccurence= logs.indexOf("error",firstOccurencelogs + 1);
console.log("secondOccurence :",secondOccurence);     //secondOccurence : 3

//thirdoccurrence
let thirdOccurence= logs.indexOf("error",secondOccurence + 1);
console.log("thirdOccurence :",thirdOccurence);  //thirdOccurence : 5

// 13. lastIndexOf()
// ============================================================

// lastIndexOf() returns the LAST index
// of a specified element.
console.log(" lasrIndexOf()------------------");

let lastIndexOf= logs.lastIndexOf("error");
console.log("lastIndexOf :", lastIndexOf);  //lastIndexOf : 5


// 14. at()
// ============================================================

// at() is used to access an array element
// using positive or negative indexes.
//
// Syntax:
//
// array.at(index);


// Positive index

let data = [10, 20, 30, 40, 50];

console.log(data.at(2));

// Negative index

console.log(data.at(-3));

// Output:
// 30
