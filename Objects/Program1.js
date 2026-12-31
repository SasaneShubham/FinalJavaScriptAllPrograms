// 1. OBJECT IN JAVASCRIPT
// ============================================================
// An object is a collection of properties stored as key-value pairs.

// It allows us to represent a real-world entity and its related
// information and behavior.

let testCase={

    testCaseID: "TC01",
    testName  : "Login Test",
    priority  : 'High',
    severity   : "Medium",
    expectedResult : "Successful login"
}

console.log(testCase);
console.log(testCase.priority);
console.log(testCase.severity);
console.log(testCase.expectedResult);
console.log(testCase.testCaseID);
console.log(Object.keys(testCase).length); //5

// 6. NESTED OBJECT

let details= {

    name: "Shubham",
    designation : "Sasane",
    no :222,

    address :{
        area: "Somatane Phata",
        colony: "Gorakshanagar Colony",
        pin : 410506
    },

    skills:{
        primary : "Java_selenium",
        secondary: "Playwright- Javascript"
    }
}

console.log(details);
console.log(details.address.pin);  //Somatane Phata
console.log(details["skills"]);  //{ primary: 'Java_selenium', secondary: 'Playwright- Javascript' }
console.log(details["address"]); //{ area: 'Somatane Phata', colony: 'Gorakshanagar Colony', pin: 410506 }
console.log(details["name"]);    //Shubham
console.log(details["no"]);   //222
console.log(Object.keys(details).length); //4