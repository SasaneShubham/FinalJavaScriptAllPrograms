class Employee {

    // Private data
    #salary;

    constructor(name, salary) {

        this.name = name;
        this.#salary = salary;
    }

    // Getter: Read the private salary
    get salary() {
        return this.#salary;
    }

    // Setter: Update the private salary with validation
    set salary(newSalary) {

        if (newSalary > 0) {
            this.#salary = newSalary;
        } else {
            console.log("Salary must be greater than zero");
        }
    }
}

const emp1 = new Employee("Rohit", 50000);
console.log("Employee Name:", emp1.name);
console.log("Employee Salary:", emp1.salary);

emp1.salary = 60000;

console.log("Updated Salary:", emp1.salary);

emp1.salary = 0;
