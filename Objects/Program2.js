
let result={

    testName: "Login Test"
}

console.log(result);  //{ testName: 'Login Test' }

// 3. ADDING NEW PROPERTIES

result.testID="TC001";
result.priority="High";
result["severity"]="Medium"

console.log(result);
// {
//   testName: 'Login Test',
//   testID: 'TC001',
//   priority: 'High',
//   severity: 'Medium'
// }

console.log("-".repeat(40));

// 4. UPDATING EXISTING PROPERTIES

result.testID="TC010";
result.priority="Low";
result["severity"]="High";

// {
//   testName: 'Login Test',
//   testID: 'TC010',
//   priority: 'Low',
//   severity: 'High'
// }

console.log(result);

console.log("-".repeat(40));

// 5. DELETING OBJECT PROPERTIES

delete result.priority;
delete result["severity"];
console.log(result);     //{ testName: 'Login Test', testID: 'TC010' }