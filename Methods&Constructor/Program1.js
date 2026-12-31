// 1. CLASS
// ============================================================
// Definition:
// A class is a blueprint or template used to create objects.
// It defines the properties and methods that objects can have.

class details {

    greet(){

        console.log("Hello Good Morning!!");
    }

    display(){
        console.log("Bye!! I am tired");
    }
}

 let obj= new details();
 obj.greet();
 obj.display();

 console.log("-".repeat(40));

 // 2. OBJECT
// ============================================================

/*
Definition:
An object is an instance of a class. It can access the properties
and methods defined in the class.
Syntax:
const objectName = new ClassName();
*/

class car{

    showroom(showroomName,carName){

        console.log(`There is multiple ${carName} present in ${showroomName} showroomName` );
        this.showroomName=showroomName;

    }

    owner(ownerName){

        console.log(`Owner of that ${this.showroomName} is ${ownerName}`);
    }
}

let cars= new car();
cars.showroom("Tata Motors", "Tata Punch");
cars.owner("Ratanji Tata");