
let str="Hello";
let countVowels=0;
let countConsonants=0;

for(let i=0; i<str.length;i++){

    let ch=str[i].toLowerCase();

    if(ch>="a" && ch<="z" ){
        if("aeiou".includes(ch)){
        countVowels++;
        }
    else{
        countConsonants++;
    }
}
}
console.log("Vowels Count: ",countVowels);
console.log("Consonants Count: ",countConsonants);