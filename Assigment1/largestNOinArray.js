const prices = [783833, 3230889, 424, 29582, 7,99999999];

let largest = prices[5];

for (let i = 1; i < prices.length; i++) {

    // If current element is greater than largest,
    // update the largest value.

    if (prices[i] > largest) {
        largest = prices[i];
    }
}

console.log("Largest Number:", largest);