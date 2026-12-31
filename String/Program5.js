// 3. repeat()

let star = "*";

console.log(star.repeat(20));
// 4. RIGHT-ANGLED TRIANGLE
// ============================================================

/*
Complete Flow:
i = 1 -> repeat(1) -> *
i = 2 -> repeat(2) -> **
i = 3 -> repeat(3) -> ***
i = 4 -> repeat(4) -> ****
i = 5 -> repeat(5) -> *****
*/

for(let i=0; i<=5 ; i++){
    console.log("*".repeat(i));
}

// 5. INVERTED TRIANGLE
console.log("-".repeat(40));
// ============================================================

/*
Complete Flow:

i = 5 -> repeat(5) -> *****
i = 4 -> repeat(4) -> ****
i = 3 -> repeat(3) -> ***
i = 2 -> repeat(2) -> **
i = 1 -> repeat(1) -> *
*/

for(let j=5; j>=0; j--){
    console.log("*".repeat(j));
}

// 6. PYRAMID PATTERN
console.log("-".repeat(40));
//     *
//    ***
//   *****
//  *******
// *********


for(let i=1;i<=5;i++){
    console.log(" ".repeat(5-i) + "*".repeat(2*i - 1));
}

// 7. DIAMOND PATTERN
console.log("-".repeat(40));
let n=5;
for(let i=1; i<=n; i++){
    console.log(" ".repeat(n-i) + "*".repeat(2*i -1));
}
for(let i=n-1; i>=1; i--){
    console.log(" ".repeat(n-i) + "*".repeat(2*i -1));
}

