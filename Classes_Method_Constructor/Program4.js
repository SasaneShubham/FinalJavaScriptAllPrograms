

class car{

    constructor(name, comapany, model) {
        this.name=name;
        this.comapany=comapany;
        this.model=model;
    }

    start(){
        console.log(this.name + " car started");
    }

    details(){
        console.log("Car Name: "+ this.name);
        console.log("Car Company: "+ this.comapany);
        console.log("Car model: "+ this.model);
    }

    end(message){
        console.log("Car Stopped :" + message);
    }
}

let obj= new car("Tata nexon", "Tata Motors", 2023);
obj.start();
obj.details();
obj.end("Traffic Signal");
₹