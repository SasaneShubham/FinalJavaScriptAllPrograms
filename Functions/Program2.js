
console.log("//  Arae of rectangle-------------");
function area(length , breadth){

    console.log(`Area of rectangle : ${length * breadth}`)
}

area(20,40);

console.log("//  Default Parameter------------");

function greet(name= "Rahul"){
    console.log(` Welcome ${name} !!`);
}
greet("Shubham");
greet();

console.log("//  Multiple Parameters------------");
// Example 3: Multiple Parameters

function details(name="Shubham", role, salary){

    console.log(`Name: ${name} - Role: ${role} - Salary: ${salary}`)
}

details("Rahul", "QA", 542524); //Name: Rahul - Role: QA - Salary: 542524 
details("QA", 542524);          //Name: QA - Role: 542524 - Salary: undefined
details();                      //Name: Shubham - Role: undefined - Salary: undefined


// Example 4: Missing Argument
console.log("//  Missing Argument------------");

function mul(num1 , num2 , num3){
    console.log("Multiplication :", num1 * num2 * num3);
}
mul(20,10);     //Multiplication : NaN
mul(20,10,30);  //Multiplication : 6000

// Example 4: Extra Argument
console.log("//  Extra Argument------------");

function add(num1 , num2 , num3){
    console.log("Addition :", num1+ num2+ num3);
}
add(10,10,10,40);  //Addition : 30

