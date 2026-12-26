
const num=[21, -22, 84, -43, 55, 65,-98];

let pos=0;  //1  //2 //3 //4
let neg=0;  //1  //2 //3

for(let i=0;i< num.length;i++){

    if(num[i]>0){  //21>0
        pos++;
    }
    if(num[i]<0){ //-21<0
        neg++;
    }
}
console.log(`Positive no count is : ${pos}`);
console.log(`Negative no count is : ${neg}`);