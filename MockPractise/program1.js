

// // let a=24 + "6";

// let c="1" 

// let d= Boolean(c);
// console.log(d);
// console.log(typeof d);

 let z=[1, 2, 3, 4];

 let f=Math.max(...z);
 console.log(f);

// let largest = z[0];

// for(let i=1; i<=z.length; i++){

//     if(z[i] < largest){
//         largest= z[i];
//     }
// }
// console.log("smallest: "+largest);


// *
// **
// ***
// ****
// *****


for(let i=1; i<=5; i++){


    for(let j=1; j<=i; j++){
        process.stdout.write("* ");
        
    }
    console.log();

    
}

    //    *
    //   * *
    //  * * * 
    // * * * *
    


    for (let i = 1; i <= 5; i++) {
    console.log(" ".repeat(5 - i) + "*".repeat(2 * i - 1));
}

