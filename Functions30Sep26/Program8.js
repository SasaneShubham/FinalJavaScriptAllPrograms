
// 5. Return Boolean - Login Validation

function condition(username, password){

 if (username === "Admin" && password =="Pass"){
    return true;
 }   
 return false;

}
let check=condition("Admin", "Pass");
console.log(check);

console.log("------------------------------------------");

// 6. Return Value from Array Processing

function cond(num){
    let smallestNo= num[0];
    
    for(let i=1; i < num.length ;i++){
        if(num[i] < smallestNo){
            smallestNo= num[i];
        }
        

    } return smallestNo;

}
let result=cond([12,9,34,2,54]);
console.log("Smallest No :",result);