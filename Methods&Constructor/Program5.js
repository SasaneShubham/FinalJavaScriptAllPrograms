
// 1. DEFAULT CONSTRUCTOR
// ============================================================

/*
Definition:
A constructor that takes no parameters is commonly called a
no-argument constructor.

It executes automatically when an object is created using new.

Important:
A JavaScript class can contain only one constructor method.
Defining two constructor methods in the same class causes a SyntaxError.
*/

class Student {

    // Default / no-argument constructor
    constructor() {
        console.log("Student object created");
    }

    /*
    We cannot define another constructor in the same class.

    constructor() {
        console.log("Test object created");
    }
    */
}

// Creating objects invokes the constructor automatically
const s1 = new Student();