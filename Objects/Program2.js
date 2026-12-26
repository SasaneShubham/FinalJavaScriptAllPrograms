
//Nested object

let empl= {
     firstName: "Rakesh",
     lastName : "Sharma",
     age : 23,

     address : {
            homeNo: 34,
            colony: "Gorakshanagar Coclony",
            landmark: `Birla Ganpati`,

     },

     personalDetails : {
            hasCar: true,
            hasHouse : false,
            hasland  :true
     }

}
console.log('------------------------------------------');
console.log(empl);
console.log(empl.firstName);
console.log(empl.lastName);
console.log(empl.age);
console.log("------------------------------------------");
console.log(empl.address.homeNo);
console.log(empl.address.colony);
console.log(empl.address.landmark);
console.log("------------------------------------------");
console.log("has car :",empl.personalDetails.hasCar);
console.log("has house :",empl.personalDetails.hasHouse);
console.log("has land :", empl.personalDetails.hasland);
