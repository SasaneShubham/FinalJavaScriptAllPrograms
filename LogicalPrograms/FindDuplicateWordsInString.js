

let str="Shubham Sasane Shubham";
let word=str.split(" ");

for(let i=0; i<word.length; i++){


if(word.indexOf(word[i]) !== word.lastIndexOf(word[i])){

          if(word.indexOf(word[i]) == i){
                 console.log(word[i]);
       }

}

}

