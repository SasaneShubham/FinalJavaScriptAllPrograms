// class Employee1 {

//     displayName() {
//         console.log("Employee Name: Rahul");
//     }

//     displaySalary() {
//         this.displayName();
//         console.log("Salary: 50000");
//     }

//     displayDetails() {
//         this.displayName();
//         this.displaySalary();

//         console.log("Employee details displayed");
//     }
// }

// // Create an object
// const emp = new Employee1();

// emp.displayDetails();

// let str= "  Playwright   is   awesome  " ;
// let newStr=str.trim();
// console.log(newStr);
// // let split=newStr.split(" ");
// // console.log(split);
// // console.log(split.length);
// let join=newStr.join('/');
// console.log(join);
class Student2 {

    // Constructor accepts three parameters
    constructor(name, rollNo, result) {

        // Assigning parameter values to object properties
        this.name = name;
        this.rollNo = rollNo;
        this.result = result;
    }
}

// Creating an object and passing values to the constructor
const obj3 = new Student2("Rohit", 2);

//Accessing object properties
console.log(obj3.name);
console.log(obj3.rollNo);
console.log(obj3.result);


