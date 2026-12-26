// Common Array Methods:
//
// 1. push()
// 2. pop()
// 3. shift()
// 4. unshift()
// 5. splice()
// 6. slice()


let arr=["test1", "test2" , "test3", "test4", "test5"];

let x=arr.join("/");
console.log(x);
console.log(typeof x);

arr.push("test6");   
console.log(arr);    //[ 'test1', 'test2', 'test3', 'test4', 'test5', 'test6' ]

arr.pop();
console.log(arr);   //[ 'test1', 'test2', 'test3', 'test4', 'test5' ]

arr.shift("test0");
console.log(arr);   //[ 'test2', 'test3', 'test4', 'test5' ]

arr.unshift("test1");
console.log(arr);   //[ 'test1', 'test2', 'test3', 'test4', 'test5' ]
//let arr=["test1", "test2" , "test3", "test4", "test5"];
arr.splice(2,1);
console.log(arr);   //[ 'test1', 'test2', 'test4', 'test5' ]

arr.splice(2,0,"test3");
console.log(arr);   //[ 'test1', 'test2', 'test3', 'test4', 'test5' ]

let result=arr.slice(1,3);
console.log(result);   //[ 'test2', 'test3' ]

let result1=arr.slice(1);
console.log(result1);  //[ 'test2', 'test3', 'test4', 'test5' ]