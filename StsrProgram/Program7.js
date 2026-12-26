let counter = 1;

for (let i = 1; i <= 4; i++) {  //1 //2  //3  //4  //5

    for (let j = 1; j <= i; j++) {  
        process.stdout.write(counter + " ");  //1  //2   //3  //4
        counter++;  //2 //3  //4  //5  //6  //7 //8  //9 //10 //11
    }

    console.log();
}

//1
//2 3
//4 5 6
//7 8 9 10
