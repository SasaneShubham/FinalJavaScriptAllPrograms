

let studentInfo={
    name : "Shubham",
    lastName : "Sasane",
    stdandard : '6th',
    grade : 'A'
}

console.log("--------Iterating using for of loop using enteries-------------");

for(let [key,value] of Object.entries(studentInfo)){
    console.log(`${key} : ${value}`);
}

for(let enteries of Object.entries(studentInfo)){
    console.log(enteries);
}