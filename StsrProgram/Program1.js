
// *
// **
// ***
// ****
// *****

for(let i=1;i<=5;i++){

    for(let j=1; j<=i; j++){
        process.stdout.write(" *");
    }
    console.log();
}



for(let i=1;i<=5;i++){   //1
    let str="";
    for(let j=1;j<=i;j++){  //1  
       // process.stdout.write(i);  //1
            str=str+j;
    }
    console.log(str);
}