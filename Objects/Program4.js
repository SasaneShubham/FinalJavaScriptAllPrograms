//Array Destructuring

let student=["rohit", "rahul", "virat"];

let [first , second, third]=student;

console.log(first);
console.log(second);
console.log(third);

console.log("---------------------------------------------");

let data=[53, 77, 95];

let[a,b ,c]=data;
console.log(a);
console.log(b);
console.log(c);

console.log("---------------------------------------------");
//missing array element

let info=['Raj', 23, , 'A'];

let[x,y, ,z]=info;
console.log(x);
console.log(y);
console.log(z);

console.log("-----------------Default values in destructuring----------------------------");

let cities=["Pune"];

let [city1, city2="Mumbai"]=cities;

console.log(city1);
console.log(city2);