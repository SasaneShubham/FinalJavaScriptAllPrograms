// 6. ITERATING THROUGH OBJECT PROPERTIES
// ============================================================

//Iteration means accessing object properties one by one.

let student = {
    name: "Ketan",
    age: 30,
    grade: "A",
    city: "Pune"
};

for(let data in student){
    console.log(`${data} : ${student[data]}`);
}

console.log("-".repeat(40));
// 7. Object.keys()

let keys= Object.keys(student);
console.log("Keys: ",keys);    //[ 'name', 'age', 'grade', 'city' ]


console.log("-".repeat(40));
// 8. Object.values()

let values= Object.values(student);
console.log("Values :",values);  //[ 'Ketan', 30, 'A', 'Pune' ]

console.log("-".repeat(40));


// 9. Object.entries()

let enteries= Object.entries(student);
console.log("Enteries :", enteries);
// Enteries : [
//   [ 'name', 'Ketan' ],
//   [ 'age', 30 ],
//   [ 'grade', 'A' ],
//   [ 'city', 'Pune' ]
// ]

console.log("-".repeat(40));
// 10. ITERATING USING Object.entries()

for(let [key, value] of Object.entries(student)){
    console.log(`${key} : ${value}`);
}

// name : Ketan
// age : 30
// grade : A
// city : Pune