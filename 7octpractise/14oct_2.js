class Student1 {

    // Constructor executes automatically when an object is created
    constructor() {
        console.log("Hi");
    }

    // Normal method
    demo() {
        console.log("Hello");
    }
}

// Creating an object invokes the constructor automatically
const obj2 = new Student1();

// Calling the normal method
 obj2.demo();


 console.log("----------------------------------------")


 class Car {

    // Constructor receives the brand parameter
    constructor(brand ,model) {

        // Assigning the parameter value to the object's brand property
        this.brand = brand;
        this.model = model;
    }

    // Method to display the brand
    display() {

        // Accessing the current object's brand property
        console.log(this.brand);
        console.log(this.model);
    }
    
}

// Creating an object and passing the brand name
let obj4 = new Car("Tata", 2026);

// Calling the display method
obj4.display();

console.log(new Date());


console.log("--------------------------------------");
class Student {
 constructor(name1, rollNo, grade) {

        // Initializing the student's properties
        this.name1 = name1;
        this.rollNo = rollNo;
        this.grade = grade;
          console.log(this.name1);
          console.log(this.rollNo);
          console.log(this.grade);
         
        // Every student starts with zero attendance
        this.attendance = 0;
    }



    markAttendance(name2) {
         this.name2=name2;
        // Increment attendance by 1
        this.attendance++;

        // Display the updated attendance
        console.log(
            `${this.name2} attendance marked. Total attendance: ${this.attendance}`
        );
    }

    getResult(name5, rollNo,grade ) {
        this.name5=name5;
        this.rollNo=rollNo;
        this.grade=grade;

        console.log(
            `${this.name5} (Roll No: ${this.rollNo}) - Grade: ${this.grade}`
        );
    }

    isEligibleForExam() {

        return this.attendance >= 1;
    }
}
const obj5=new Student("Shubham", 23, 'A');
obj5.markAttendance("Sagar");
obj5.getResult("Rohit" ,34, "B");
let result=obj5.isEligibleForExam();
console.log(result);