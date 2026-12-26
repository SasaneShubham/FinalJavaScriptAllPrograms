
let score = 0;
let round = 0;

while (true) {

    round++; //0  
    score += 5;  //score=score+5  //0+5=5

    console.log(`Round ${round}: score = ${score}`);

    if (score >= 100) {
        console.log("Target score Reached");
        break;
    }
}

//in post increment value is printed as in first iteration and then incremented in second iteration.