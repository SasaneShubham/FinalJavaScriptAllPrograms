
let str = "programming";

for(let i=0; i<=str.length; i++){

    if(str.indexOf(str[i]) !== str.lastIndexOf(str[i])){

        if(str.indexOf(str[i]) == i){
            console.log(str[i]);
        }

    }
}