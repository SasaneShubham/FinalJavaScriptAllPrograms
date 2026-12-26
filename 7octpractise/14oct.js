class Student{

    // Method to display student details
   display() {
        console.log("Student details");
    }

    // Method to display student name
    showName() {
        console.log("Student Name");
    }

   
}
Student.display();


// Syntax for creating an object:
//
// let/const objectName = new ClassName();

// Creating an object of the Student class
let obj = new Student();

//Calling methods using the object
obj.display();
obj.showName();

