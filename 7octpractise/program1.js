

marks = [80, 90, 56, 99, 100, 105];
let total = 1;

for (let mark of marks) {

    total = total / mark;
}

console.log("Total:", total);


console.log("----------------------")
let browsers = ["Chrome", "Firefox", "Edge", "Safari", "IE"];

for (let index in browsers) {
    console.log(` ${index} : ${browsers[index]}`);
}


console.log("----------------------")

marks = [45, 75, 60, 35, 90, 50];

for (let a in marks) {

    if (marks[a] >= 50) {

        console.log(` ${a} : ${marks[a]}`);
    }
}
console.log("----------------------")

let user = {
    name: "Rahul",
    role: "QA",
    experience: 5,
    rollno : 34
};

for (let key in user) {
console.log(key);
}




let queue = ["Test1", "Test2"];

let x=queue.pop();

console.log(queue);
console.log("Array:", queue);
console.log(x + " Test4");


console.log("----------------------")

let stack = ["Step1", "Step2", "Step3"];

let removedStep = stack.shift();

console.log("Removed:", removedStep);
console.log("Array:", stack);


stack.unshift("Step1");

console.log(stack);

console.log("----------------------")

let features = ["Login", "Search", "Cart", "Payment", "Logout"];

// Remove one element from index 2

let removed = features.splice(2, 1);

console.log("Removed:", removed);
console.log("Features:", features);

console.log("----------------------")
features = ["Login", "Search", "Cart", "Payment", "Logout"];


// Add elements at index 2
// deleteCount = 0 means don't remove anything

features.splice(2, 0, "Test1", "Test2");

console.log(features);

console.log("----------------------")
features.splice(0, 2, "SSO Login");

console.log(features);


features.splice(2);

console.log(features);

console.log("----------------------")

let abc =[10, 20, 30, 40 ,50];

let length= abc.length;
console.log(length);

let z= abc.slice(2, 4);
console.log(z);


let emptyArray = new Array(5);

console.log(emptyArray);
console.log("Length:", emptyArray.length);