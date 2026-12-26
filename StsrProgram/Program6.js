

//  let row=5;

// for (let i = 1; i <= row; i++) { //1 //2 //3
//     let line = "";  
//     for (let j = 1; j <= i; j++) {  //1 //2 
//         line += j + " ";    //0+1=1  //0+1=1 //0+2=2
//     }
//     console.log(line); //1
// }

//other simple method
let row = 5;

for (let i = 1; i <= row; i++) {

    for (let j = 1; j <= i; j++) {
        process.stdout.write(j + " ");
    }

    console.log();
}


