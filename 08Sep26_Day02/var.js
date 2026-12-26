// var is function-scoped.
// var does NOT have block scope.
//
// Blocks include:
// 1. if
// 2. else
// 3. for
// 4. while

if(true){
    var x=89;
}
console.log(x);

for(var i=2;i<=20;i=i+2){
       console.log("inside block  "+i);
}
console.log("outside block" +i);

// Explanation:
// Even though x was created inside the if block, it can still be accessed outside the block 
// because var is function-scoped.
// Problem 1 - var is not block-scoped.
// The variable can be accessed outside an if or for block.

// var was the traditional way to declare variables in JavaScript.

// Re-declaration is allowed

var rollno=34;
var rollno=98;

//console.log(rollno);

// Re-assignment is allowed
rollno=12;
console.log(rollno);