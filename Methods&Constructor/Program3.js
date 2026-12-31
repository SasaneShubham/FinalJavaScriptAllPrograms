
class car{

    constructor(brand, name , color){

        this.brand=brand;
        this.name= name;
        this.color= color;

    }

    start(){
        console.log(`${this.name} is started`);
    }

    details(){

        console.log(`Brand: ${this.brand}`);
        console.log(`Name: ${this.name}`);
        console.log(`Color: ${this.color}`);

    }

    stop(){
        console.log(`${this.name} stopped due to signal`)
    }
}

let str= new car("Maruti Suzuki", "Swift", "White");
str.details();
str.start();
str.stop();