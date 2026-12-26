let year = 2000;

if (year % 4 === 0) {

    if (year % 100 === 0) {

        if (year % 400 === 0) {
            console.log("Leap Year");
        }
        else {
            console.log("Not a Leap Year");
        }
    }
    else {
        console.log("Leap Year");
    }
}
else {
    console.log("Not a Leap Year");
}

// let year = 2024;

// if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
//     console.log("Leap Year");
// } else {
//     console.log("Not a Leap Year");
// }