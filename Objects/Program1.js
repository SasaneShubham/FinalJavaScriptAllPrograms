

let studentInfo={
    name : "Shubham",
    lastName : "Sasane",
    stdandard : '6th',
    grade : 'A'
}

console.log(studentInfo);
console.log(studentInfo.name);
console.log(studentInfo["lastName"]);
console.log(studentInfo["grade"]);
console.log(studentInfo["stdandard"]);

console.log("-----------------------Updating property--------------------------");
//updating the existing property

studentInfo.name="Rohit";
studentInfo.stdandard="5th";

console.log(studentInfo);


console.log("-----------------------Adding new property--------------------------");
//Add new property

studentInfo.percentage= '98.45%';
studentInfo.age =34;

console.log(studentInfo);


console.log("-----------------------Delete property--------------------------");

//delete propoert

delete studentInfo.percentage;
delete studentInfo.age;

console.log(studentInfo);


console.log("-----------------------Iterating property using for in loop--------------------------");

for(let key in studentInfo){
    console.log(`${key} : ${studentInfo[key]}`);
}

console.log("-----------------------Object keys--------------------------");

let keys= Object.keys(studentInfo);
console.log(keys);

console.log("-----------------------Object values--------------------------");

let values= Object.values(studentInfo);
console.log(values);

console.log("-----------------------Enteries: key and value both--------------------------");

let enteries= Object.entries(studentInfo);
console.log(enteries);