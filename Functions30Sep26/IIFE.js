
//simple eg: IIFE

(function () {

    console.log("Calling IIFE function");
}
)

();

//eg : IIFE with paramerter

(function (a,b){

  let sum=a+b;
  console.log("addition :",sum)
}
)
(20,30);