let a = "reshma suryawanshi reshma";

let words = a.split(" ");

for (let i = 0; i < words.length; i++) {

    let count = 0;

    if (words.indexOf(words[i]) !== i) {
        continue;
    }

    for (let j = 0; j < words.length; j++) {

        if (words[i] === words[j]) {
            count++;
        }
    }

    console.log(words[i] + " = " + count);
}