
let str = "banana";

for (let i = 0; i <= str.length; i++) {
let count = 0;

    if (str.indexOf(str[i]) !== i) {
        continue;
     }

    for (let j = 0; j < str.length; j++) {

        if (str[i] === str[j]) {

            count++;

        }
}
    console.log(str[i] + "=" + count);
}