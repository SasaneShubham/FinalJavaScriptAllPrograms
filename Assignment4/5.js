// Q5. Find First Non-Repeated Character 
// Input: "aabbccdde" 
// Output: "e" 
// Input:"javascript" 
// Output:"j"

nonRepeatedChar("aabbccdde");
console.log();
nonRepeatedChar("javascript");

function nonRepeatedChar(str){

    for(let i=0 ; i<=str.length-1;i++){

        let count=0;

        for(let j=0; j<=str.length ;j++){

            if(str[i] === str[j]){

                count++;
            }
        }
        if(count === 1){
            process.stdout.write(str[i]);
        }
    }
}