// 3. CONSTRUCTOR
// ============================================================

/*
Definition:
A constructor is a special method inside a class that executes
automatically when an object is created using the new keyword.

It is commonly used to initialize object properties.
*/

class details {

   constructor(){
        // Constructor executes automatically when an object is created
        console.log("Hello Good Morning!!");
    }

    display(){
        console.log("Bye!! I am tired");
    }
}

let obj= new details();
obj.display();

 console.log("-".repeat(40));

 class studentDetails{

    constructor(name ,rollno, grade){
        this.name=name;
        this.rollno=rollno;
        this.grade= grade;
}

    details(){
        console.log(`My Name is ${this.name}`);
        console.log(`Roll No is ${this.rollno}`);
        console.log(`Grade : ${this.grade}`);
    }
}

let info= new studentDetails("Shubham", 34, 'A');
info.details();

// 6. THIS KEYWORD
// ============================================================

/*
Definition:
In a class constructor, this refers to the newly created object.

It is commonly used to initialize the properties of that object.

In a regular class method, this generally refers to the object
that calls the method.
*/
