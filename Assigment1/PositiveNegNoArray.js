const nums = [10, -5, 20, -8, 1, 14, -2];

let pos = 0;
let neg = 0;

for (let i = 0; i < nums.length; i++) {

    if (nums[i] > 0) {
        pos++;
    }

    if (nums[i] < 0) {
        neg++;
    }
}

console.log("Positive Numbers: " + pos);
console.log("Negative Numbers: " + neg);

let str = "Play";
console.log(str.length);

console.log("----------");
let num = 5;

while (num <= 10) {
    process.stdout.write(num + " ");
    num++;
}

console.log();