
//call back function-1

function outerfunction(callback){

    console.log("Calling outer function");
    callback();
}

function innerfunction(){

    console.log("Calling innerfunction");
}

outerfunction(innerfunction);


//call back function-2 with parameters

function add(a, b ,callback ){

    let sum=a+b;
    callback(sum);

}

function greet(sum){

    console.log(sum);
    console.log("Hello");
}
add(30, 20 ,greet);