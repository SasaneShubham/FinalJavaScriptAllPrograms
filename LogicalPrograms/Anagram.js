// What is an Anagram?

// Two strings are called anagrams when they contain the same characters with the 
// same frequency, but the order can be different.

let str1 = "race";
let str2 = "care";

let sorted1 = str1.split("").sort().join("");
let sorted2 = str2.split("").sort().join("");

if (sorted1 === sorted2) {
    console.log("Strings are Anagrams");
} else {
    console.log("Strings are not Anagrams");
}

