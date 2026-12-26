
let num=[23, 54, 65, 13, 85, 32, 98, 11];

let largest=num[0];

for(let i=1; i<=num.length;i++){

    if(num[i]>largest){
        largest=num[i];
    }

}
console.log(largest);




let a= 121 + "64";
console.log(a);

let b=64;
let c=String(b);
console.log(typeof c);

let d= "45.33f";
console.log(typeof d);
let e=Number(d);
console.log(typeof e);
console.log(d);

let f=parseInt(d);
console.log(f);
console.log(typeof f);

let g=parseFloat(d);
console.log(g);
console.log(typeof g);