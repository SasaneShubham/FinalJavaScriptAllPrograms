//class with non parametrized constructor and non static method

class emp {

    constructor (){
        console.log("Employee Name: ", "Shubham");
    }

    salary(){
        console.log("Salary : ", "10LPA");
    }
}

const obj=new emp();
obj.salary();
