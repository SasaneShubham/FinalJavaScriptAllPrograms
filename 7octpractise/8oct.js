let pathParts = [
    "Home",
    "User",
    "Credentials"
];

console.log(pathParts);

let path = pathParts.join("/");

let path1 = pathParts.join();


console.log(path);
console.log(path1);

console.log("-----------------------------");

let numbers = [10, 5, 25, 2, 100];

numbers.sort();
console.log(numbers);


console.log("-----------------------------");

let numbers1 = [10, 5, 25, 2, 100];

numbers1.sort((a, b) => a - b);

console.log(numbers1);
console.log(numbers1.reverse());
console.log(numbers1[1]);


console.log("-----------------------------");

let logs = ["info", "error", "warn", "error", "info", "error"];

let firstIndex = logs.indexOf("error");

console.log("First error index:", firstIndex);

let secondIndex = logs.indexOf(
    "error",
    firstIndex + 1
);
console.log(secondIndex);


let thirdIndex = logs.indexOf(
    "error",
    secondIndex + 1
);
console.log(thirdIndex);





let data = [10, 20, 30, 40, 50];

console.log(data.at(-1));



let table = [
    ["Name", "Age", "City","Rahul"],
    ["Raj", 20, "Pune"],
    ["Rohit", 40, "Mumbai"],
    ["Rahul", 30, "Delhi"],
    ["Amit", 35, "Nashik"]
];

console.log(table);
console.log(table[4][2]);
console.log("Rows:", table.length);
console.log("Columns:", table[0].length);



function findLargest(arr) {

    let max = arr[0]; //10  //2030 

    for (let i = 1; i < arr.length; i++) {

        if (arr[i] > max) {  //2030>10   3>2030  223>2030 

            max = arr[i];   //2030
        }
    }

    return max;
}

let maximum = findLargest([10, 2030, 3, 223, 400, 1]);

console.log("Largest:", maximum);


let a= function(Greet){
    console.log("Shubham " + Greet);
}
a("Learn javascript");


let numbers2 = [10, 20, 30, 40, 50];

let [first,second, ...remaining] = numbers2;

console.log("First:", first ,second);
console.log("Remaining:", remaining);




function printNumber1(...numbers) {

    console.log(numbers);
}

printNumber1(10, 20, 30, 40);
console.log(String(null));

let str = "JavasJcriptJ";

console.log(str.indexOf("J")); // 0
console.log(str.indexOf("J", 1))


let text = "Javascript Programming";

console.log("Original       :", text);

console.log("slice()        :", text.slice());