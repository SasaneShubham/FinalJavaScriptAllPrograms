
// let result = ["PASS", "PASS", "FAIL", "PASS", "FAIL"];

// let passCount = 0;

// for (let i = 0; i < result.length; i++) {

//     if (result[i] === "FAIL") {
//         console.log(`TC ${i + 1}: Skipping Failed Test`);
//         continue;
//     }

//     passCount++;

//     console.log(`TC ${i + 1}: Processing Passed Test`);
// }

// console.log(`Total Passed Test Cases: ${passCount}`);


for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        console.log(`i = ${i}, j = ${j}`);
    }
}
