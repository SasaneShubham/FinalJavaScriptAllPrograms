// ============================================================
// ARRAY ITERATION
// ============================================================

// Iteration means accessing array elements one by one.
//
// Common ways to iterate through an array:
//
// 1. for loop
// 2. while loop
// 3. do...while loop
// 4. for...of loop
// 5. for in loop

let scenario= ["Login Test", "Search Test", "Add to Cart", "Checkout Test" ,"Logout Test"];

console.log(scenario);

console.log("Using // 1. for loop----------------");
for(let i=0; i<scenario.length;i++){
    console.log(`Scenario ${i+1} : ${scenario[i]}`);
}

console.log("Using // 2. while loop----------------");

let i=0;

while(i<scenario.length){
    console.log(`Scenario ${i+1} : ${scenario[i]}`);
    i++;
}

console.log("Using // 3.do while loop----------------");

let j=0;

do{
    console.log(`Scenario ${j+1} : ${scenario[j]}`)
    j++;
}
while(j<scenario.length);

// 4. for...of loop
console.log("Using // 4.for of loop----------------");

for(let test of scenario){
    console.log("Scenario :",test);
}

console.log("Using // 5.for in loop----------------");

for(let scene in scenario){
    console.log("Scenario :", scene);
}
// Scenario : 0
// Scenario : 1
// Scenario : 2
// Scenario : 3
// Scenario : 4
