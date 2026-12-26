
str = "Hello";
i = 0;

do {
    console.log(str[i]);
    i++;
} while (i > str.length);

str = "Hello";

for (let index in str) {
    console.log("Index:", index, "Character:", str[index]);
}



let lang = "JavaScript";

for (let i = lang.length - 1; i >= 0; i--) {
    process.stdout.write(lang[i]);
}

console.log();


//[JavaScript,Playwright,Testing]


let str2 = " JavaScript Playwright Testing ";

let words = str2.split(" ");
let result = "";    //tpircSavaJ //thgirwyalP //gnitseT
 

for (let i = 0; i < words.length; i++) {

  let reverseWord = "";

    for (let j = words[i].length - 1; j >= 0; j--) {
        reverseWord = reverseWord + words[i][j];  //tpircSavaJ //thgirwyalP

    }

    result = result + reverseWord + " ";
}
//console.log(result);

console.log(result.trim());




let str3 = "JavaScript Playwright Testing";
console.log(str3[0]);




str2 = "JavaScript Playwright Testing";

let word = "";   //J
let result1 = ""; //JavaScript

for (let i = 0; i <= str2.length; i++) {

    if (i < str2.length && str2[i] !== " ") {
        word = str2[i] + word;  //      //a+J=aJ  //v+aJ=vaJ
        word =  word + str2[i] ; 
    } else {
        result1 = result1 + word + " "; //tpircSavaJ 
        word = "";
    }
}
console.log(result1);



let car = {
    brand: [10, 20 ,30 , 40],
    model: {a:1, b:2, c:3, d:4},
    year: null,
    isElectric: false,
    isXUV : undefined
};

console.log(car);
console.log(Object.keys(car).length);
console.log(Object.keys(car.model).length);
console.log(car.model.b);


console.log("---------------------------------------------")

let employee = {
    name: "Rohit",
    department: "QA Automation",

    address: {
        city: "Pune",
        state: "MH",
        zip: "411001"
    },

    skills: {
        primary: "Playwright",
        secondary: "Selenium"
    }
};

console.log(Object.keys(employee).length); // 4

console.log(employee);



let originalNumbers = [10, 20, 30];
console.log(Math.max(...originalNumbers)); // 30
console.log(Math.min(...originalNumbers)); // 10





let testResult = {
    name: "Login Test"
};

// Adding a property using dot notation

testResult.status = "Pass";

console.log(testResult);
// { name: "Login Test", status: "Pass" }

// Adding a property using bracket notation

testResult["Duration"] = 3.5;

console.log(testResult);
// { name: "Login Test", status: "Pass", Duration: 3.5 }


// Adding a property dynamically

let propertyName = "browser";

testResult[propertyName] = "Chrome";

console.log(testResult);