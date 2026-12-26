
const num=[4 , 20, 50, 2, 3, 60, 6];

let sum=0; //20 //70 //130

for(let i =0; i<num.length;i++){

    if(num[i]>10){
        sum=sum + num[i];
    }

}
console.log(`Sum of no greater then 10 is : ${sum}`);