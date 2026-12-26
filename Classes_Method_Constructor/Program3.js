//constructor with parameters
class car{

    constructor (name, model,company){
        this.name=name;
        this.model=model;
        this.company=company;

    }
}
const obj= new car("Tata Punch", 2024, "Tata");
console.log(obj);
console.log(obj.name);
console.log(obj.model);
console.log(obj.company);
