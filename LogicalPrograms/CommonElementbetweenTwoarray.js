// 6. CommonElementbetweenTwoarray

let arr1 = ["Java", "Python", "PHP", "C#", "C++"];
let arr2 = ["SQL", "MySQL", "Oracle", "C#", "Java"];

let common = [];

for (let item of arr1) {
    if (arr2.includes(item)) {
        common.push(item);
    }
}

console.log(common);



