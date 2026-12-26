
let table = [
    ["1", "2", "3", "10"],
    ["4", "5", "6"],
    ["7", "8", "9"]
]

console.log(table);  //[ [ '1', '2', '3' ], [ '4', '5', '6' ], [ '7', '8', '9' ] ]

//length of all rows
console.log(table.length);   //3-No of rows

//length of particulat column
console.log(table[0].length);   //4 columns in first row

console.log(table[1][1]);     //5
console.log(table[0][2]);     //3
console.log(table[2][1]);     //8

//update

console.log(table[0][3]="11"); // [ [ '1', '2', '3', '11' ], [ '4', '5', '6' ], [ '7', '8', '9' ] ]
console.log(table);


//add new row

table.push(["10" ,"11" ,"12", "13"]);
console.log(table);
// [
//   [ '1', '2', '3', '11' ],
//   [ '4', '5', '6' ],
//   [ '7', '8', '9' ],
//   [ '10', '11', '12', '13' ]
// ]
